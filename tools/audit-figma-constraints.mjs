// ---------------------------------------------------------------------------
// audit-figma-constraints.mjs
// ---------------------------------------------------------------------------
//
// Audit LECTURE SEULE des contraintes de redimensionnement des logos Figma.
// Liste, par set de composants, combien de noeuds de contenu sont en
// SCALE/SCALE (redimensionnement proportionnel propre) vs autre chose
// (risque de deformation au redimensionnement).
//
// Usage :
//   set -a && . ./.env && set +a   # charge FIGMA_TOKEN
//   node tools/audit-figma-constraints.mjs
//
// Le correctif associe (ecriture, cote plugin Figma) :
//   tools/figma-fix-logo-constraints.js
// ---------------------------------------------------------------------------

const FILE_KEY = "YO9cW75K8aLcM5BbojZAqB"; // Comete Design System

const SETS = {
  "❖ Logo / Light": "1981:36092",
  "❖ Logo / Dark": "1984:6709",
  "❖ Logo / Mono": "19216:1281",
  "❖ Logo / AppIcon": "19216:1330",
  "❖ Logo / Events": "19215:1078",
  _LogoEntityIcon: "2892:50876",
  _LogoEntityRootName: "2890:48488",
  _LogoEntitySuffix: "2888:47644",
  "_CodeParts/Icon": "19205:21110",
  "_CodeParts/RootName": "19205:21305",
  "_CodeParts/Suffix": "19205:21347",
};

const CONTENT_TYPES = new Set([
  "VECTOR",
  "INSTANCE",
  "FRAME",
  "BOOLEAN_OPERATION",
  "GROUP",
  "RECTANGLE",
]);

const token = process.env.FIGMA_TOKEN;
if (!token) {
  console.error("FIGMA_TOKEN manquant. Faire: set -a && . ./.env && set +a");
  process.exit(1);
}

// On interroge directement les IDs des sets (independant de la page qui les
// contient : les masters _Code parts sont sur une autre page que "❖ Logo").
const ids = Object.values(SETS).join(",");
const res = await fetch(
  `https://api.figma.com/v1/files/${FILE_KEY}/nodes?ids=${encodeURIComponent(ids)}`,
  { headers: { "X-Figma-Token": token } },
);
if (!res.ok) {
  console.error("Erreur API Figma:", res.status, await res.text());
  process.exit(1);
}
const data = await res.json();

const parentOf = new Map();
function index(node, parent) {
  parentOf.set(node.id, parent ?? null);
  for (const c of node.children ?? []) index(c, node);
}
for (const entry of Object.values(data.nodes)) {
  if (entry?.document) index(entry.document, null);
}

function find(id) {
  return data.nodes[id]?.document ?? null;
}

function* walk(node) {
  yield node;
  for (const c of node.children ?? []) yield* walk(c);
}

let totalBad = 0;
for (const [name, id] of Object.entries(SETS)) {
  const set = find(id);
  if (!set) {
    console.log(`${name.padEnd(22)} INTROUVABLE (${id})`);
    continue;
  }
  let ok = 0;
  let bad = 0;
  const kinds = new Map();
  for (const node of walk(set)) {
    if (!CONTENT_TYPES.has(node.type)) continue;
    const parent = parentOf.get(node.id);
    if (parent?.layoutMode && parent.layoutMode !== "NONE") continue; // auto-layout : contraintes ignorees
    const c = node.constraints;
    if (!c) continue;
    if (c.horizontal === "SCALE" && c.vertical === "SCALE") {
      ok++;
    } else {
      bad++;
      const k = `${node.type} ${c.horizontal}/${c.vertical}`;
      kinds.set(k, (kinds.get(k) ?? 0) + 1);
    }
  }
  totalBad += bad;
  console.log(
    `${name.padEnd(22)} ok=${String(ok).padStart(4)}  non-scale=${String(bad).padStart(4)}`,
  );
  for (const [k, v] of [...kinds.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`    ${String(v).padStart(4)}  ${k}`);
  }
}
console.log(`\nTotal noeuds non-scale/scale : ${totalBad}`);
process.exit(totalBad > 0 ? 1 : 0);
