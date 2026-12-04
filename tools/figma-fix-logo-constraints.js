// ---------------------------------------------------------------------------
// figma-fix-logo-constraints.js
// ---------------------------------------------------------------------------
//
// Corrige les contraintes de redimensionnement des logos dans Figma.
//
// Probleme : sur la page "❖ Logo" du fichier Comete Design System, la plupart
// des vecteurs internes des logos ont des contraintes autres que SCALE/SCALE
// (dominant : CENTER/SCALE). Resultat : quand on redimensionne un logo, le
// dessin se deforme (les proportions ne sont pas conservees).
//
// Ce script met TOUS les descendants des sets de composants de logos en
// contraintes SCALE/SCALE, pour un redimensionnement proportionnel propre.
//
// L'API REST Figma etant en lecture seule, ce correctif doit tourner DANS
// Figma, cote plugin. Deux facons de l'executer :
//
//   A) Plugin "Scripter" (le plus simple pour un one-shot)
//      1. Installer le plugin "Scripter" depuis la Community Figma.
//      2. Ouvrir le fichier "Comete Design System", page "❖ Logo".
//      3. Coller ce script dans Scripter, puis Run.
//
//   B) Selection manuelle (fallback si les IDs ont change)
//      Selectionner les sets de logos sur la page, puis lancer le script :
//      il opere sur la selection si elle n'est pas vide, sinon sur les IDs
//      ci-dessous.
//
// SECURITE : ce script MODIFIE la source de design partagee. Avant de lancer :
//   - dupliquer la page "❖ Logo" (ou le fichier), ou
//   - verifier que l'historique de versions Figma est a jour (restauration
//     possible en cas de probleme).
//
// Verification apres coup : relancer l'audit en lecture seule
//   (comete-logos : node scripts/audit-figma-constraints, si ajoute) ou
//   re-tirer un coin d'un logo pour controler que les proportions tiennent.
// ---------------------------------------------------------------------------

// Sets de composants de logos a corriger (page "❖ Logo", fichier
// YO9cW75K8aLcM5BbojZAqB). Corriger les masters _Entity* ET les sets Logo/*
// car les contraintes peuvent etre surchargees au niveau de chaque instance.
const LOGO_SET_IDS = [
  "1981:36092", // ❖ Logo / Light
  "1984:6709", // ❖ Logo / Dark
  "19216:1281", // ❖ Logo / Mono
  "19216:1330", // ❖ Logo / AppIcon
  "19215:1078", // ❖ Logo / Events
  "2892:50876", // Figma parts / _LogoEntityIcon
  "2890:48488", // Figma parts / _LogoEntityRootName
  "2888:47644", // Figma parts / _LogoEntitySuffix
  // Vrais maitres de geometrie (les "Figma parts" les instancient). Les
  // vecteurs de ces 3 sets ne sont PAS surchargeables depuis une instance :
  // c'est ici qu'il faut poser SCALE/SCALE.
  "19205:21110", // _Code parts / <LogoProductIcon>
  "19205:21305", // _Code parts / <LogoProductRootName>
  "19205:21347", // _Code parts / <LogoProductSuffix>
];

async function resolveRoots() {
  // Priorite a la selection utilisateur si presente.
  if (figma.currentPage.selection.length > 0) {
    return figma.currentPage.selection.slice();
  }
  const roots = [];
  for (const id of LOGO_SET_IDS) {
    const node = await figma.getNodeByIdAsync(id);
    if (node) roots.push(node);
    else console.warn("Noeud introuvable (ID change ?) :", id);
  }
  return roots;
}

function isAutoLayoutChild(node) {
  const p = node.parent;
  return !!p && "layoutMode" in p && p.layoutMode !== "NONE";
}

async function run() {
  const roots = await resolveRoots();
  if (roots.length === 0) {
    figma.notify("Aucun noeud a traiter (selection vide, IDs introuvables).");
    return;
  }

  let fixed = 0;
  let already = 0;
  let skippedAuto = 0;
  let errors = 0;

  const stack = [...roots];
  while (stack.length > 0) {
    const node = stack.pop();

    if ("constraints" in node) {
      // Les enfants d'un Auto Layout ignorent les contraintes : on n'y touche
      // pas (inutile, et l'API peut lever une erreur).
      if (isAutoLayoutChild(node)) {
        skippedAuto++;
      } else {
        const c = node.constraints;
        if (c && c.horizontal === "SCALE" && c.vertical === "SCALE") {
          already++;
        } else {
          try {
            node.constraints = { horizontal: "SCALE", vertical: "SCALE" };
            fixed++;
          } catch (e) {
            errors++;
            console.warn("Echec sur", node.type, node.id, String(e));
          }
        }
      }
    }

    if ("children" in node) {
      for (const child of node.children) stack.push(child);
    }
  }

  const msg = `SCALE/SCALE applique : ${fixed} corrige(s), ${already} deja ok, ${skippedAuto} ignore(s) (auto-layout), ${errors} erreur(s).`;
  console.log(msg);
  figma.notify(msg, { timeout: 6000 });
}

run();
