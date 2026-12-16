import { readFile, readdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import process from "node:process";

const componentLevels = ["atoms", "molecules", "organisms", "templates"];
const requiredFiles = [
  "src/styles/tokens.css",
  "src/components/atoms/category-dot/category-dot.tsx",
  "src/components/molecules/category-label/category-label.tsx",
  "src/components/molecules/topic-card/topic-card.tsx",
  "src/components/organisms/category-navigation/category-navigation.tsx",
  "src/components/organisms/topic-list/topic-list.tsx",
  "src/components/templates/blog-index-template/blog-index-template.tsx",
  "src/app/page.tsx",
  "docs/atomic-design.md",
];

async function exists(value) {
  try { await stat(value); return true; } catch { return false; }
}

async function walk(directory, extension) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await walk(absolute, extension));
    else if (entry.isFile() && absolute.endsWith(extension)) found.push(absolute);
  }
  return found;
}

export async function checkFrontArchitecture(root = process.cwd()) {
  const errors = [];
  for (const file of requiredFiles) if (!await exists(path.join(root, file))) errors.push(`Fichier architectural absent : ${file}`);
  for (const level of componentLevels) {
    const directory = path.join(root, "src/components", level);
    if (!await exists(directory) || (await walk(directory, ".tsx")).length === 0) errors.push(`Niveau Atomic sans exemple : src/components/${level}`);
  }

  const tokensPath = path.join(root, "src/styles/tokens.css");
  const tokens = await exists(tokensPath) ? await readFile(tokensPath, "utf8") : "";
  for (const prefix of ["--color-", "--font-", "--space-", "--radius-", "--shadow-", "--motion-"]) {
    if (!tokens.includes(prefix)) errors.push(`Famille de tokens absente : ${prefix}`);
  }

  const globalsPath = path.join(root, "src/app/globals.css");
  const globals = await exists(globalsPath) ? await readFile(globalsPath, "utf8") : "";
  if (!globals.includes('@import "../styles/tokens.css";')) errors.push("globals.css doit importer la source de tokens.");

  const cssFiles = await walk(path.join(root, "src"), ".css");
  const rawColor = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(/i;
  const visualProperty = /^\s*(?:color|background(?:-color)?|font-(?:family|size|weight)|line-height|letter-spacing|margin(?:-[\w-]+)?|padding(?:-[\w-]+)?|gap|border(?:-[\w-]+)?|outline(?:-[\w-]+)?|border-radius|box-shadow|transition(?:-[\w-]+)?|animation(?:-[\w-]+)?|width|min-width|max-width|height|min-height|max-height|top|right|bottom|left|z-index)\s*:\s*([^;]+);/i;
  const technicalException = /^(?:0(?:\s+0){0,3}|100%|100vw|auto|none|inherit|initial|currentcolor|transparent|1fr|0 0 auto)$/i;
  const hasArbitraryValue = (line) => {
    const declaration = line.match(visualProperty);
    if (!declaration) return false;
    const value = declaration[1].trim();
    return !value.includes("var(") && !technicalException.test(value) && !/%$/.test(value);
  };
  const positiveFixtures = ["padding: 17px;", "font-size: 13px;", "box-shadow: 0 2px 4px #000;"];
  const negativeFixtures = ["padding: 0;", "width: 100%;", "color: var(--color-text);", "flex: 0 0 auto;"];
  if (!rawColor.test(["color: ", "#fff", ";"].join("")) || positiveFixtures.some((line) => !hasArbitraryValue(line))) errors.push("L’autotest des valeurs visuelles manque un cas positif.");
  if (rawColor.test("color: var(--color-text);") || negativeFixtures.some(hasArbitraryValue)) errors.push("L’autotest des valeurs visuelles produit un faux positif.");
  for (const file of cssFiles.filter((value) => value !== tokensPath)) {
    const relative = path.relative(root, file).split(path.sep).join("/");
    const text = await readFile(file, "utf8");
    if (rawColor.test(text)) errors.push(`Couleur brute hors tokens : ${relative}`);
    for (const [index, line] of text.split(/\r?\n/).entries()) {
      const declaration = line.match(visualProperty);
      if (declaration && hasArbitraryValue(line)) errors.push(`Valeur visuelle arbitraire : ${relative}:${index + 1} (${declaration[1].trim()})`);
    }
  }

  const tsxFiles = await walk(path.join(root, "src"), ".tsx");
  for (const file of tsxFiles) {
    const text = await readFile(file, "utf8");
    if (/style\s*=\s*\{\{/.test(text)) errors.push(`Style objet littéral interdit : ${path.relative(root, file)}`);
  }
  return errors;
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const errors = await checkFrontArchitecture();
  if (errors.length) { console.error(errors.map((error) => `- ${error}`).join("\n")); process.exit(1); }
  console.log("Architecture front valide : 4 niveaux de composants, pages App Router et tokens centralisés.");
}
