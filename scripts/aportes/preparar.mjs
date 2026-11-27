import { execFileSync } from "node:child_process";
import { closeSync, mkdtempSync, openSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const [slug, ...archivos] = process.argv.slice(2);
const rutas = archivos.map((archivo) => archivo.replaceAll("\\", "/").replace(/^\.\//, ""));

if (
  !/^[a-z0-9][a-z0-9-]{0,59}$/.test(slug ?? "") ||
  rutas.length === 0 ||
  rutas.some((ruta) => !ruta || path.win32.isAbsolute(ruta) ||
    ruta.split("/").some((parte) => [".", "..", ".git"].includes(parte.toLowerCase())))
) {
  console.error("Uso: npm run aporte:preparar -- nombre-corto ruta/archivo [otra/ruta]");
  process.exit(1);
}

const raiz = execFileSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" }).trim();
const git = (args, opciones) =>
  execFileSync("git", args, { cwd: raiz, encoding: "utf8", ...opciones })?.trim() ?? "";

const base = git(["rev-parse", "--verify", "origin/main"]);
const ancestro = git(["merge-base", "HEAD", base]);
const temporal = mkdtempSync(path.join(tmpdir(), "ventana-aporte-"));
const directorio = path.join(temporal, "propuesta");
const rama = `aporte/${slug}-${path.basename(temporal).slice(-6).toLowerCase()}`;
const indice = path.join(temporal, "indice");
const parche = path.join(temporal, "aporte.patch");
const env = { ...process.env, GIT_INDEX_FILE: indice };
let creado = false;

try {
  git(["read-tree", ancestro], { env });
  git(["--literal-pathspecs", "add", "-A", "--", ...rutas], { env });

  const fd = openSync(parche, "w");
  try {
    git(["diff", "--cached", "--no-ext-diff", "--no-textconv", "--binary", ancestro], {
      env,
      stdio: ["ignore", fd, "pipe"],
    });
  } finally {
    closeSync(fd);
  }

  if (statSync(parche).size === 0) {
    throw new Error("La selección no tiene cambios para compartir.");
  }

  git(["worktree", "add", "-b", rama, directorio, base]);
  creado = true;
  console.log(`Rama: ${rama}\nCarpeta: ${directorio}`);

  git(["apply", "--3way", "--index", parche], { cwd: directorio });
  console.log(git(["diff", "--cached", "--name-status"], { cwd: directorio }));
} catch (error) {
  console.error(error.stderr?.trim() || error.message);
  if (creado) {
    console.error("Revisá los conflictos o cambios pendientes en la carpeta de la propuesta.");
  }
  process.exitCode = 1;
} finally {
  rmSync(indice, { force: true });
  rmSync(parche, { force: true });
  if (!creado) rmSync(temporal, { recursive: true, force: true });
}
