const [major, minor, patch] = process.versions.node
  .split(".")
  .map((part) => Number.parseInt(part, 10));

const isSupported =
  (major === 20 && (minor > 19 || (minor === 19 && patch >= 0))) ||
  major > 22 ||
  (major === 22 && (minor > 12 || (minor === 12 && patch >= 0)));

if (isSupported) {
  process.exit(0);
}

console.error(
  [
    `Unsupported Node.js version: ${process.versions.node}.`,
    "This project uses Vite 7 and requires Node.js 20.19+ or 22.12+.",
    "Switch to the repo version from .nvmrc (24.14.0) or another supported Node release, then rerun the command.",
  ].join("\n")
);

process.exit(1);
