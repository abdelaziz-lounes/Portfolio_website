// Prefix for files in /public when the site is served from a sub-path
// (e.g. GitHub Pages: https://user.github.io/<repo>/). Empty on a root domain.
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
