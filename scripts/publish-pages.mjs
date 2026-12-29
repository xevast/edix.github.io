import { cp, readdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const nextCli = join(repositoryRoot, "node_modules", "next", "dist", "bin", "next");
const build = spawnSync(process.execPath, [nextCli, "build"], {
  cwd: repositoryRoot,
  env: {
    ...process.env,
    NEXT_PUBLIC_BASE_PATH: "/edix.github.io",
  },
  stdio: "inherit",
});

if (build.error) throw build.error;
if (build.status !== 0) {
  process.exitCode = build.status ?? 1;
} else {
  const exportDirectory = join(repositoryRoot, "out");
  for (const entry of await readdir(exportDirectory)) {
    await cp(join(exportDirectory, entry), join(repositoryRoot, entry), {
      recursive: true,
      force: true,
    });
  }
  await writeFile(join(repositoryRoot, ".nojekyll"), "");
  console.log("Static export copied to the GitHub Pages root.");
}
