// ---------------------------------------------------------------------------
// EventLogo — cartouche des événements Comète (Figma set ❖ Logo / Events).
// ---------------------------------------------------------------------------
//
// Comète nue et nom composé en Noto Sans Bold (texte vectorisé), dans une
// pastille. Ni pictogramme ni suffixe, pour ne pas être confondu avec un
// logiciel. Couleurs pilotées par `.comete-event--{theme}` (styles/logos.css).

import { type ReactElement, type SVGAttributes, useId } from "react";
import {
  EVENT_CATEGORY_PATHS,
  EVENT_ICON_GRADIENT_TRANSFORM,
  EVENT_ICON_PATH,
  EVENT_NAME_PATHS,
  EVENT_VIEWBOX,
} from "../event-paths";
import type { EventEntity, EventLogoTheme } from "../types";

export interface EventLogoProps
  extends Omit<SVGAttributes<SVGSVGElement>, "color"> {
  /** Événement représenté. */
  event: EventEntity;
  /** Fond sur lequel le cartouche est posé. @default "light" */
  theme?: EventLogoTheme;
  /** Hauteur en px, la largeur suit le ratio du cartouche. @default 69 */
  size?: number;
  className?: string;
}

export function EventLogo({
  event,
  theme = "light",
  size = EVENT_VIEWBOX.height,
  className,
  ...rest
}: EventLogoProps): ReactElement {
  const gradientId = `comete-event-gradient-${useId().replace(/:/g, "")}`;
  const { width, height } = EVENT_VIEWBOX;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width={(size * width) / height}
      height={size}
      fill="none"
      aria-hidden="true"
      className={[`comete-event--${theme}`, className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <rect
        x="1.5"
        y="1.5"
        width={width - 3}
        height={height - 3}
        rx={(height - 3) / 2}
        strokeWidth="3"
        style={{
          fill: "var(--_event-background)",
          stroke: "var(--_event-border)",
        }}
      />
      <path d={EVENT_ICON_PATH} fill={`url(#${gradientId})`} />
      <g opacity="0.7" style={{ fill: "var(--_event-category)" }}>
        {EVENT_CATEGORY_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g style={{ fill: "var(--_event-name)" }}>
        {EVENT_NAME_PATHS[event].map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <defs>
        <radialGradient
          id={gradientId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform={EVENT_ICON_GRADIENT_TRANSFORM}
        >
          <stop style={{ stopColor: "var(--logo-comete-gradient-light)" }} />
          <stop
            offset="0.7358"
            style={{ stopColor: "var(--logo-comete-gradient-dark)" }}
          />
        </radialGradient>
      </defs>
    </svg>
  );
}

EventLogo.displayName = "EventLogo";
