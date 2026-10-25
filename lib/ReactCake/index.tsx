import { useMemo, type CSSProperties, type ReactNode } from "react";
import { extent } from "d3-array";

import { useDimensions } from "../hooks/useDimensions";
import type { Padding, ScaleLike } from "../types";
import Context from "./context";

interface ReactCakeProps {
  x?: string | ((d: unknown, i: number) => Datum);
  x2?: string | ((d: unknown, i: number) => Datum);
  y?: string | ((d: unknown, i: number) => Datum);
  data?: unknown[];
  flatData?: unknown[];
  padding?: Padding;
  xScale?: ScaleLike;
  yScale?: ScaleLike;
  zScale?: ScaleLike;
  style?: CSSProperties;
  children?: ReactNode;
}

const ReactCake = ({
  data,
  flatData,
  x,
  x2,
  y,
  z,
  xDomain,
  xRange,
  yDomain,
  zDomain,
  yRange,
  zRange,
  xScale,
  yScale,
  zScale,
  padding = { left: 0, right: 0, top: 0, bottom: 0 },
  children,
  style,
}: ReactCakeProps) => {
  const {
    ref: containerRef,
    width: containerWidth,
    height: containerHeight,
  } = useDimensions();

  const _padding = { left: 0, top: 0, right: 0, bottom: 0, ...padding };

  const _x = typeof x === "string" ? (d) => d[x] : x;
  const _x2 = typeof x2 === "string" ? (d) => d[x2] : x2;
  const _y = typeof y === "string" ? (d) => d[y] : y;
  const _z = typeof y === "string" ? (d) => d[z] : z;

  const xIsBandscale = typeof xScale.bandwidth === "function";
  const yIsBandscale = typeof yScale.bandwidth === "function";
  const zIsBandscale = typeof zScale.bandwidth === "function";

  const width = Math.max(0, containerWidth - _padding.left - _padding.right);
  const height = Math.max(0, containerHeight - _padding.top - _padding.bottom);

  const extentX = xIsBandscale
    ? Array.from(new Set(data.map((d) => _x(d))))
    : extent(flatData || data, _x);

  const extentY = yIsBandscale
    ? Array.from(new Set(data.map((d) => _y(d))))
    : extent(flatData || data, _y);

  const extentZ = zIsBandscale
    ? Array.from(new Set(data.map((d) => _z(d))))
    : extent(flatData || data, _z);

  const _xScale = xScale?.range([0, width]).domain(xDomain || extentX);

  const _yScale = yScale
    ?.range([0, height - _padding.bottom - _padding.top])
    .domain(extentY);

  const _zScale = zScale?.range(zRange).domain(zDomain || extentZ);

  const context = useMemo(() => {
    return {
      data: data,
      x: _x,
      x2: _x2,
      y: _y,
      z: _z,
      xScale: _xScale,
      yScale: _yScale,
      zScale: zScale,
      xGet: (d: unknown) => _xScale(_x(d)),
      yGet: (d: unknown) => _yScale(_y(d)),
      zGet: (d: unknown) => _zScale(_z(d)),
      height: height || 0,
      width: width || 0,
      containerWidth: containerWidth || 0,
      containerHeight: containerHeight || 0,
      padding: _padding,
      viewBox: [0, 0, width, height],
    };
  }, [
    _xScale,
    _yScale,
    containerHeight,
    containerWidth,
    data,
    height,
    padding,
    x,
    x2,
    y,
    z,
    width,
    zScale,
  ]);

  return (
    <div
      ref={containerRef}
      style={{
        ...style,
        position: "relative",
        width: "100%",
        height: "100%",
      }}
    >
      <Context.Provider value={context}>{children}</Context.Provider>
    </div>
  );
};

export default ReactCake;
