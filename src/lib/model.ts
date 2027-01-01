import {
  Box3,
  DirectionalLight,
  EdgesGeometry,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  type Material,
  Mesh,
  type Object3D,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

const INK = "#131313";
const CREASE = 0.6;
// Outlines on a finely curved part are noise, and slow to work out.
const MAX_OUTLINED = 60_000;

/** Draws a model into an element. Parts are nodes with a `label`, and may say which way they `pull` apart. */
export async function show(
  element: HTMLElement,
  src: string,
  onPick: (label: string) => void,
) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  const { scene: model } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(src)
    .catch((error) => {
      renderer.dispose();
      throw error;
    });

  // The files leave normals out to stay small.
  const meshes: Mesh[] = [];
  model.traverse((each) => each instanceof Mesh && meshes.push(each));
  const shapes = new Map(
    Array.from(new Set(meshes.map(({ geometry }) => geometry))).map(
      (geometry) => [
        geometry,
        {
          edges:
            geometry.index && geometry.index.count < MAX_OUTLINED
              ? new EdgesGeometry(geometry, 35)
              : undefined,
          smooth: toCreasedNormals(geometry, CREASE),
        },
      ],
    ),
  );
  const ink = new LineBasicMaterial({ color: INK });
  for (const mesh of meshes) {
    const { edges, smooth } = shapes.get(mesh.geometry)!;
    mesh.geometry = smooth;
    if (edges) mesh.add(new LineSegments(edges, ink));
  }

  const scene = new Scene();
  scene.add(model, new HemisphereLight("#ffffff", "#9a9a9a", 2.4));
  const sun = new DirectionalLight("#ffffff", 2.2);
  sun.position.set(-1, 1.6, 1.4);
  scene.add(sun);

  const bounds = new Box3().setFromObject(model);
  const middle = bounds.getCenter(new Vector3());
  const radius = bounds.getSize(new Vector3()).length() / 2;

  const parts: { home: Vector3; node: Object3D; pull: Vector3 }[] = [];
  model.traverse((node) => {
    if (!node.userData.label) return;
    const pull = node.userData.pull
      ? new Vector3(...node.userData.pull)
      : new Box3()
          .setFromObject(node)
          .getCenter(new Vector3())
          .sub(middle)
          .multiplyScalar(0.8);
    parts.push({ home: node.position.clone(), node, pull });
  });

  const camera = new PerspectiveCamera(30, 1, radius / 50, radius * 50);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(middle);
  // The wheel and a finger moving up or down belong to the page.
  controls.enableZoom = false;
  controls.enablePan = false;
  renderer.domElement.style.touchAction = "pan-y";
  // Out of the layout, so the frame can shrink.
  renderer.domElement.style.position = "absolute";

  const away = new Vector3(-0.62, 0.42, 1).normalize();

  // How far back to stand so a full turn from the current tilt stays in view.
  const reach = (box: Box3) => {
    const up = Math.tan((Math.PI / 360) * camera.fov);
    const tilt = Math.asin(away.y);
    const corner = new Vector3();
    let distance = 0;
    for (let i = 0; i < 8; i++) {
      corner
        .set(
          i & 1 ? box.max.x : box.min.x,
          i & 2 ? box.max.y : box.min.y,
          i & 4 ? box.max.z : box.min.z,
        )
        .sub(middle);
      const around = Math.hypot(corner.x, corner.z);
      for (let turn = 0; turn < 32; turn++) {
        const angle = (turn / 16) * Math.PI;
        const across = Math.abs(around * Math.sin(angle));
        const ahead = around * Math.cos(angle);
        const high = corner.y * Math.cos(tilt) - ahead * Math.sin(tilt);
        const toward = corner.y * Math.sin(tilt) + ahead * Math.cos(tilt);
        distance = Math.max(
          distance,
          toward + Math.abs(high) / up,
          toward + across / (up * camera.aspect),
        );
      }
    }
    return distance * 1.06;
  };
  const place = (amount: number) => {
    for (const { home, node, pull } of parts)
      node.position.copy(home).addScaledVector(pull, amount);
  };
  place(1);
  const open = new Box3().setFromObject(model);
  place(0);
  let near = 0;
  let far = 0;

  const draw = () => renderer.render(scene, camera);
  const fit = (amount = 0) => {
    const distance = near + (far - near) * amount;
    camera.position.copy(middle).addScaledVector(away, distance);
    controls.update();
    draw();
  };
  let apart = 0;
  controls.addEventListener("change", () => {
    away.copy(camera.position).sub(middle).normalize();
    draw();
  });

  const resize = new ResizeObserver(() => {
    const { clientHeight, clientWidth } = element;
    if (!clientHeight || !clientWidth) return;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    near = reach(bounds);
    far = Math.max(near, reach(open));
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(clientWidth, clientHeight);
    fit(apart);
  });
  resize.observe(element);

  const ray = new Raycaster();
  const point = ({ clientX, clientY, buttons, type }: PointerEvent) => {
    if (buttons && type === "pointermove") return;
    const { height, left, top, width } = element.getBoundingClientRect();
    ray.setFromCamera(
      new Vector2(
        ((clientX - left) / width) * 2 - 1,
        1 - ((clientY - top) / height) * 2,
      ),
      camera,
    );
    let node: Object3D | null =
      ray.intersectObjects(meshes, false)[0]?.object ?? null;
    while (node && !node.userData.label) node = node.parent;
    onPick(node?.userData.label ?? "");
  };
  const leave = () => onPick("");
  const turn = (event: KeyboardEvent) => {
    const [across, up] = {
      ArrowDown: [0, -1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, 1],
    }[event.key] ?? [0, 0];
    if (!across && !up) return;
    event.preventDefault();
    away.applyAxisAngle(new Vector3(0, 1, 0), across * 0.2);
    away.y = Math.max(-0.95, Math.min(0.95, away.y + up * 0.15));
    away.normalize();
    fit(apart);
  };
  element.addEventListener("pointermove", point);
  element.addEventListener("pointerdown", point);
  element.addEventListener("pointerleave", leave);
  element.addEventListener("keydown", turn);
  element.append(renderer.domElement);

  return {
    parts: parts.length,
    spread(amount: number) {
      apart = amount;
      place(amount);
      fit(amount);
    },
    stop() {
      resize.disconnect();
      controls.dispose();
      element.removeEventListener("pointermove", point);
      element.removeEventListener("pointerdown", point);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("keydown", turn);
      for (const { edges, smooth } of Array.from(shapes.values())) {
        edges?.dispose();
        smooth.dispose();
      }
      for (const { material } of meshes) (material as Material).dispose();
      ink.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
