# Personal Site

Written with NextJS and Tailwind.

## Changing what it says

- **Projects and jobs** are in the [board](https://github.com/vincentvella/board) repo's `showcase/`, shared with vellapps.com. Pages pick up changes by themselves within about a minute, without a deploy. Their screenshots are here, in `public/images/`.
- **Everything else** (contacts, resume sections, press) is in `src/content/site.ts`, and the bag is in `src/content/bag.ts`. Pushing to main deploys.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## CV Page Info

Built with some influence from [Bartosz Jarocki's CV Project](https://github.com/BartoszJarocki/cv)
