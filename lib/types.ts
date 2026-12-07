import { type ReactNode } from "react";

export type DatumValue = number | string | Date;
export type TickFormatter<TValue = DatumValue> = (value: TValue) => ReactNode;

export type DomainLike =
  | [min: number | null, max: number | null]
  | Array<string | number | null>
  | ((domain: Array<any>) => Array<any>)
  | undefined;

export interface ScaleLike<T = DatumValue> {
  (value: unknown): number;
  domain: (domain: DomainLike) => ScaleLike<T>;
  range: (range: [number, number]) => ScaleLike<T>;
  ticks?: (count?: number) => T[];
  tickFormat?: (count?: number) => TickFormatter<T>;
  bandwidth?: () => number;
  invert?: (d: number) => ScaleLike;
}

export type Accessor = string | ((d: unknown, i?: number) => unknown);

export interface ContextValue {
  width: number;
  height: number;
  xScale: ScaleLike;
  yScale: ScaleLike;
  zScale?: ScaleLike;
  x: Accessor;
  x2: Accessor;
  y: Accessor;
  data: unknown[];
  xGet?: (d: unknown) => number;
  yGet?: (d: unknown) => number;
  zGet?: (d: unknown) => number | string;
  padding: {
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  };
}

export interface LayoutProps {
  /**
   * Sets the CSS `overflow` property.
   * @defaultValue "visible"
   */
  overflow?: "hidden" | "visible";
  /**
   * Sets the `aria-label` attribute
   */
  label?: string;
  /**
   * Sets the `aria-labelledby` attribute
   */
  labelledBy?: string;
  /**
   * Sets the `aria-describedby` attribute
   */
  describedBy?: string;
  /**
   * Sets the CSS `z-index` property
   */
  zIndex?: number;
  /**
   * Sets the CSS `pointer-events` property.
   * @defaultValue true
   */
  pointerEvents?: boolean;
  /**
   * Adds an optional CSS class to the container
   */
  className?: string;
}
