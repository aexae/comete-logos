// ---------------------------------------------------------------------------
// AppIcon — icône d'application (Figma set ❖ Logo / AppIcon).
// ---------------------------------------------------------------------------
//
// L'icône de l'entité (EntityIcon, apparence brand) sur une tuile carrée en
// `--surface-default`. Gabarit Figma : tuile 64, icône 40 centrée (marge 12).
// La tuile est un <span> : l'icône des entités à double corps est elle-même un
// <span> qui contient deux <svg>, qu'on ne peut pas imbriquer dans un <svg>.

import type { CSSProperties, HTMLAttributes, ReactElement } from "react";
import type { AppIconEntity } from "../types";
import { EntityIcon } from "./EntityIcon";

const TILE = 64;
const ICON = 40;

export interface AppIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Entité représentée. */
  entity: AppIconEntity;
  /** Côté de la tuile en px. L'icône garde le rapport Figma (40 sur 64). @default 64 */
  size?: number;
  className?: string;
  style?: CSSProperties;
}

export function AppIcon({
  entity,
  size = TILE,
  className,
  style,
  ...rest
}: AppIconProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      className={["comete-app-icon", className].filter(Boolean).join(" ")}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        background: "var(--surface-default)",
        ...style,
      }}
      {...rest}
    >
      <EntityIcon
        entity={entity}
        appearance="brand"
        size={(size * ICON) / TILE}
      />
    </span>
  );
}

AppIcon.displayName = "AppIcon";
