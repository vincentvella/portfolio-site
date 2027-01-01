/** A link as people write it: "github.com/vincentvella". */
export function unlink(link: string) {
  return link.replace(/^(tel:|mailto:|https?:\/\/(www\.)?)/, "");
}
