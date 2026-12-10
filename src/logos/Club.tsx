// ---------------------------------------------------------------------------
// Club — Comète "club" logo (thin wrapper around LogoFrame).

import type { ReactElement } from "react";
import { LogoFrame } from "../components/LogoFrame";
import type { LogoProps } from "../types";

/**
 * @deprecated Logo de produit (« comète » + suffixe) qui ne correspond plus à Figma.
 * Utiliser le cartouche d’événement `<EventLogo event="club" />`. Retrait à la prochaine version majeure.
 */
export function Club(props: LogoProps): ReactElement {
  return <LogoFrame entity="club" {...props} />;
}

Club.displayName = "Club";
