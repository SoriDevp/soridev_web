import { mkdir, readdir, rename, rm, stat } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.resolve("out");

async function collectFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Normaliza los segmentos RSC generados por Next.js 16 en Windows dentro de `out/`.
 * Next.js usa `path.relative` con `\` al exportar, creando subdirectorios `__next.ruta\__PAGE__.txt`
 * en lugar de `__next.ruta.__PAGE__.txt`, lo que provoca 404 en hosting estático.
 */
async function flattenNextSegmentDirs(currentDir) {
  const entries = await readdir(currentDir, { withFileTypes: true });
  let movedCount = 0;

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const fullPath = path.join(currentDir, entry.name);
    if (entry.name.startsWith("__next.")) {
      const nestedFiles = await collectFiles(fullPath);
      for (const filePath of nestedFiles) {
        const relativePosix = path.relative(currentDir, filePath).split(path.sep).join("/");
        const flattenedName = relativePosix.replace(/\//g, ".");
        const targetPath = path.join(currentDir, flattenedName);
        await mkdir(path.dirname(targetPath), { recursive: true });
        await rename(filePath, targetPath);
        movedCount++;
      }
      await rm(fullPath, { recursive: true, force: true });
    } else {
      movedCount += await flattenNextSegmentDirs(fullPath);
    }
  }

  return movedCount;
}

async function main() {
  const info = await stat(OUT_DIR).catch(() => null);
  if (!info || !info.isDirectory()) {
    throw new Error(`No se encontró el directorio de salida estática: ${OUT_DIR}`);
  }

  const fixed = await flattenNextSegmentDirs(OUT_DIR);
  console.log(`[fix-export-segments] Segmentos RSC normalizados en out/: ${fixed}`);
}

main().catch((error) => {
  console.error("[fix-export-segments]", error instanceof Error ? error.message : error);
  process.exit(1);
});

