// ---------------------------------------------------------------------------
// CafeComete — Comète "café" logo
// ---------------------------------------------------------------------------

import type { ReactElement } from "react";
import { LogoFrame } from "../components/LogoFrame";
import type { LogoProps } from "../types";

/**
 * @deprecated Logo de produit (« comète » + suffixe) qui ne correspond plus à Figma.
 * Utiliser le cartouche d’événement `<EventLogo event="cafe" />`. Retrait à la prochaine version majeure.
 */
export function CafeComete(props: LogoProps): ReactElement {
  return <LogoFrame entity="cafe" {...props} />;
}

CafeComete.displayName = "CafeComete";
