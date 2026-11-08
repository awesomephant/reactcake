import { type ReactNode } from "react";

export type DatumValue = number | Date | string;
export type TickFormatter<TValue = DatumValue> = (value: TValue) => ReactNode;

export type Padding = {
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
};

export interface ScaleLike<T = DatumValue> {
  (value: unknown): number;
  domain: () => T[];
  range: (range: [number, number]) => ScaleLike<T>;
  ticks?: (count?: number) => T[];
  tickFormat?: (count?: number) => TickFormatter<T>;
  bandwidth?: () => number;
  invert?: (d: number) => ScaleLike;
}

type Accessor = (x: DatumValue) => number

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
  padding: Padding;
}

export interface LayoutProps {
  overflow?: "hidden" | "visible",
  label?: string;
  labelledBy?: string;
  describedBy?: string;
}
