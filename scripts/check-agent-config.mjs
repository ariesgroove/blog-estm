import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { checkFrontArchitecture } from "./check-front-architecture.mjs";

const root = process.cwd();
const skipped = new Set([".git", ".next", "node_modules", "test-results", "playwright-report", "coverage", "out", "build"]);
const errors = [];
const posix = (value) => value.split(path.sep).join("/");
const skillNames = [
  "appliquer-react-en-senior",
  "cadrer-demande", "questionner-reformuler", "clarifier-par-exemple",
  "concevoir-architecture-atomic", "gerer-design-tokens", "concevoir-etats-interface", "implementer-lot-nextjs",
  "concevoir-strategie-test-front", "verifier-parcours-interface", "qualifier-livraison-front",
];
const required = [
  "docs/PRD.md", "docs/specs/SOCLE.md", "docs/specs/MODELE.md",
  ".github/copilot-instructions.md", ".github/agent-workflow.md",
  ".github/agents/nafy.agent.md", ".github/agents/haby.agent.md", ".github/agents/bineta.agent.md",
  ...skillNames.map((name) => `.github/skills/${name}/SKILL.md`),
  ".github/instructions/typescript-react-tests.instructions.md", "AGENTS.md", "CLAUDE.md",
  "docs/atomic-design.md", "docs/design-style-options.md", "scripts/check-front-architecture.mjs",
];

async function walk(directory = root) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && skipped.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await walk(absolute));
    else if (entry.isFile()) {
      if (entry.name === ".env" || (entry.name.startsWith(".env.") && entry.name !== ".env.example")) continue;
      found.push(absolute);
    }
  }
  return found;
}

async function exists(value) {
  try { await stat(value); return true; } catch { return false; }
}

const files = await walk();
const texts = new Map();
const contents = new Map();
for (const absolute of files) {
  const buffer = await readFile(absolute);
  const relative = posix(path.relative(root, absolute));
  contents.set(relative, buffer.toString("utf8"));
  if (!buffer.includes(0)) texts.set(relative, buffer.toString("utf8"));
}
for (const file of required) if (!texts.has(file)) errors.push(`Fichier requis absent : ${file}`);

function frontmatter(file) {
  const text = texts.get(file) ?? "";
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) { errors.push(`Frontmatter absent : ${file}`); return { fields: new Map(), body: text }; }
  const fields = new Map();
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z][A-Za-z0-9-]*):\s*(.*)$/);
    if (field) fields.set(field[1], field[2].trim());
  }
  return { fields, body: text.slice(match[0].length) };
}

const scalar = (value = "") => value.replace(/^['"]|['"]$/g, "");
const list = (value = "") => [...value.matchAll(/['"]([^'"]+)['"]/g)].map((item) => item[1]);
const same = (left, right) => JSON.stringify([...left].sort()) === JSON.stringify([...right].sort());
const agents = {
  "nafy.agent.md": {
    name: "Nafy", tools: ["read", "search", "web", "agent"],
    skills: ["cadrer-demande", "questionner-reformuler", "clarifier-par-exemple"],
  },
  "haby.agent.md": {
    name: "Haby", tools: ["read", "search", "web", "edit", "execute"],
    skills: ["concevoir-architecture-atomic", "gerer-design-tokens", "concevoir-etats-interface", "implementer-lot-nextjs", "appliquer-react-en-senior"],
  },
  "bineta.agent.md": {
    name: "Bineta", tools: ["read", "search", "web", "execute"],
    skills: ["concevoir-strategie-test-front", "verifier-parcours-interface", "qualifier-livraison-front", "appliquer-react-en-senior"],
  },
};

const agentFiles = (await readdir(path.join(root, ".github/agents"))).filter((file) => file.endsWith(".agent.md"));
if (!same(agentFiles, Object.keys(agents))) errors.push("La liste des agents ne correspond pas aux trois rôles canoniques.");
for (const [fileName, expected] of Object.entries(agents)) {
  const file = `.github/agents/${fileName}`;
  const { fields, body } = frontmatter(file);
  if (scalar(fields.get("name")) !== expected.name) errors.push(`Nom canonique incorrect : ${file}`);
  if (!scalar(fields.get("description"))) errors.push(`Description absente : ${file}`);
  if (scalar(fields.get("target")) !== "github-copilot") errors.push(`Target Copilot absent : ${file}`);
  if (scalar(fields.get("user-invocable")) !== "true") errors.push(`user-invocable doit valoir true : ${file}`);
  if (scalar(fields.get("include-custom-instructions")) !== "true") errors.push(`include-custom-instructions doit valoir true : ${file}`);
  if (!same(list(fields.get("tools")), expected.tools)) errors.push(`Outils incorrects : ${file}`);
  if (!same(list(fields.get("skills")), expected.skills)) errors.push(`Skills incorrects : ${file}`);
  if (fields.has("handoffs") || fields.has("agents")) errors.push(`Champ Local-only interdit : ${file}`);
  if (!body.includes("../copilot-instructions.md") || !body.includes("../agent-workflow.md")) errors.push(`Sources projet non référencées directement : ${file}`);
}

const skillFolders = (await readdir(path.join(root, ".github/skills"), { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
if (!same(skillFolders, skillNames)) errors.push("Le dépôt doit contenir exactement les skills attendus.");
const requiredSections = [
  "## probleme", "## signaux de declenchement", "## quand ne pas l’utiliser", "## methode pas a pas",
  "## exemple realiste complet", "## contre-exemple et correction", "## erreurs frequentes",
  "## cas limites", "## criteres de sortie", "## format de resultat observable", "## auto-verification", "## sources",
];
for (const name of skillNames) {
  const file = `.github/skills/${name}/SKILL.md`;
  const { fields, body } = frontmatter(file);
  if (!/^[a-z0-9-]+$/.test(name) || scalar(fields.get("name")) !== name) errors.push(`Nom de skill invalide : ${file}`);
  if (!scalar(fields.get("description"))) errors.push(`Description de skill absente : ${file}`);
  if ([...fields.keys()].some((field) => !["name", "description"].includes(field))) errors.push(`Frontmatter non minimal : ${file}`);
  const normalized = body.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  if (!normalized.includes("statut : experimental") || !normalized.includes("non qualifie")) errors.push(`Statut expérimental absent : ${file}`);
  for (const section of requiredSections) if (!normalized.includes(section)) errors.push(`Section substantielle absente (${section}) : ${file}`);
  if (body.length < 1800 || !/https:\/\//.test(body)) errors.push(`Guide insuffisamment développé ou sans source : ${file}`);
}

const reactSkill = texts.get(".github/skills/appliquer-react-en-senior/SKILL.md") ?? "";
if (reactSkill.includes("GUIDE-COURS.md")) errors.push("Le support de cours ne doit pas etre charge par le skill React.");
const instructionFiles = [...texts.keys()].filter((file) => file.startsWith(".github/instructions/") && file.endsWith(".instructions.md"));
if (instructionFiles.length === 0) errors.push("Aucune instruction ciblée trouvée.");
for (const file of instructionFiles) if (!scalar(frontmatter(file).fields.get("applyTo"))) errors.push(`applyTo absent : ${file}`);
if ((texts.get("AGENTS.md") ?? "") !== (texts.get("CLAUDE.md") ?? "")) errors.push("AGENTS.md et CLAUDE.md doivent être strictement identiques.");
const workflowReferences = [
  ["AGENTS.md", ".github/agent-workflow.md"], ["CLAUDE.md", ".github/agent-workflow.md"],
  [".github/copilot-instructions.md", "agent-workflow.md"], [".github/agents/nafy.agent.md", "../agent-workflow.md"],
];
for (const [file, reference] of workflowReferences) if (!(texts.get(file) ?? "").includes(reference)) errors.push(`Workflow partagé non référencé : ${file}`);

for (const [file, text] of contents) {
  if (!file.endsWith(".md")) continue;
  for (const match of text.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    let target = match[1].trim().replace(/^<|>$/g, "");
    if (/^(https?:|mailto:|#)/i.test(target)) continue;
    target = decodeURIComponent(target.split("#")[0]);
    if (!target) continue;
    const resolved = path.resolve(root, path.dirname(file), target);
    if (!resolved.startsWith(`${root}${path.sep}`) || !await exists(resolved)) errors.push(`Lien interne invalide dans ${file} : ${match[1]}`);
  }
}

const stripMarks = (value) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const hasLoopStopRule = (value) => {
  const normalized = stripMarks(value);
  return normalized.includes("troisieme defaut")
    && normalized.includes("defaut identique repete")
    && normalized.includes("plafond de deux boucles")
    && normalized.includes("arrete")
    && normalized.includes("syntheti")
    && normalized.includes("utilisateur")
    && normalized.includes("une seule question ciblee")
    && normalized.includes("actionnable")
    && (normalized.includes("jamais plusieurs") || normalized.includes("jamais en poser plusieurs"));
};
for (const file of [".github/agent-workflow.md", ".github/agents/nafy.agent.md"]) {
  if (!hasLoopStopRule(texts.get(file) ?? "")) errors.push(`Règle d'arrêt après deux boucles incomplète : ${file}`);
}
const designReferenceRules = [
  ["docs/specs/SOCLE.md", "../design-style-options.md"],
];
for (const [file, reference] of designReferenceRules) {
  const text = texts.get(file) ?? "";
  const normalized = stripMarks(text);
  if (!text.includes(reference)) errors.push(`Référentiel visuel non lié : ${file}`);
  if (!normalized.includes("decision visuelle seulement")
    || !normalized.includes("choix humain")
    || !normalized.includes("ne jamais appliquer automatiquement un style")) {
    errors.push(`Règle de non-imposition visuelle absente : ${file}`);
  }
}
for (const agentFile of agentFiles) {
  const file = `.github/agents/${agentFile}`;
  const body = texts.get(file) ?? "";
  if (!body.includes("../../docs/PRD.md") || !body.includes("../../docs/specs/MODELE.md")) errors.push(`PRD/spec absent du profil : ${file}`);
}
const nafyPolicy = stripMarks(texts.get(".github/agents/nafy.agent.md") ?? "");
if (!nafyPolicy.includes("s’il manque") || !nafyPolicy.includes("spec n’est pas validee") || !nafyPolicy.includes("ne lance pas haby")) errors.push("Garde-fou PRD/spec absent du profil Nafy.");
const boundary = (word) => new RegExp(`(?<![\\p{L}\\p{N}_])${word}(?![\\p{L}\\p{N}_])`, "iu");
const personalName = ["ch", "\u00e9", "rif"].join("");
const forbiddenNames = [["a", "bi"].join(""), ["ab", "by"].join(""), ["na", "fi"].join(""), ["bin", "ta"].join("")];
for (const name of forbiddenNames) {
  if (!boundary(name).test(name) || !boundary(name).test(`${name}.agent.md`)) errors.push("Le contrôle des noms interdits manque un cas positif.");
  for (const safe of [`e${name}`, `${name}3`, `x_${name}`]) if (boundary(name).test(safe)) errors.push("Le contrôle des noms interdits produit un faux positif.");
}
const secretPatterns = [
  /\bAKIA[0-9A-Z]{16}\b/g, /\bgh[pousr]_[A-Za-z0-9]{20,}\b/g,
  /\bsk-[A-Za-z0-9_-]{20,}\b/g, /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g,
  /(?:api[_-]?key|secret|token|password)\s*[:=]\s*["']?[A-Za-z0-9_./+=-]{12,}/gi,
];
const matchesSecret = (text) => secretPatterns.some((pattern) => { pattern.lastIndex = 0; return pattern.test(text); });
const positiveSecrets = [
  ["AK", "IA", "1234567890ABCDEF"].join(""), ["gh", "p_", "A".repeat(24)].join(""),
  ["sk", "-", "A".repeat(24)].join(""), ["-----BEGIN ", "PRIVATE KEY-----"].join(""),
  ["api", "_key=", "A".repeat(16)].join(""),
];
const negativeSecrets = ["ESTM_BLOG_API_KEY=", "token=short", "sketch-value", "example credential"];
if (positiveSecrets.some((value) => !matchesSecret(value))) errors.push("Le contrôle des secrets manque un cas synthétique positif.");
if (negativeSecrets.some((value) => matchesSecret(value))) errors.push("Le contrôle des secrets produit un faux positif synthétique.");
for (const [file, text] of contents) {
  const normalized = stripMarks(text);
  if (boundary(stripMarks(personalName)).test(normalized)) errors.push(`Nom personnel interdit : ${file}`);
  for (const name of forbiddenNames) if (boundary(name).test(normalized)) errors.push(`Nom agentique interdit : ${file}`);
  if (matchesSecret(text)) errors.push(`Secret candidat détecté : ${file}`);
}
if ([...contents.keys()].some((file) => file.startsWith(".github/prompts/") && file.endsWith(".prompt.md"))) errors.push("Les prompt files ne sont pas autorisés.");
errors.push(...(await checkFrontArchitecture(root)).map((error) => `Architecture/tokens : ${error}`));

if (errors.length) { console.error(errors.map((error) => `- ${error}`).join("\n")); process.exit(1); }
console.log(`Configuration valide : ${agentFiles.length} agents, ${skillFolders.length} skills, ${instructionFiles.length} instruction ciblée, architecture/tokens conformes.`);
