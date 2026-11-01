import { useContext, type CSSProperties, type ReactNode } from "react";
import { extent } from "d3-array";

import { useDimensions } from "../hooks/useDimensions";
import type { DatumValue, Padding, ScaleLike } from "../types";

import { createContext } from "react";
import { type ContextValue } from "../types";

const ReactCakeContext = createContext<ContextValue>(null);

interface ReactCakeProps {
  x?: string | ((d: unknown, i: number) => Datum);
  x2?: string | ((d: unknown, i: number) => Datum);
  y?: string | ((d: unknown, i: number) => Datum);
  data?: unknown[];
  flatData?: unknown[];
  padding?: Padding;
  xScale?: ScaleLike;
  yDomain?: [DatumValue | null, DatumValue | null]
  yScale?: ScaleLike;
  zScale?: ScaleLike;
  style?: CSSProperties;
  percentRange?: boolean;
  children?: ReactNode;
}

const ReactCake = ({
  data = [],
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
  percentRange = false,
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

  const xIsBandscale = xScale && typeof xScale.bandwidth === "function";
  const yIsBandscale = yScale && typeof yScale.bandwidth === "function";
  const zIsBandscale = zScale && typeof zScale.bandwidth === "function";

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

  const _xScale = xScale?.range([0, percentRange ? 100 :  width]).domain(xDomain || extentX);

  const _yScale = yScale
    ?.range([0, percentRange ? 100 : height])
    .domain([yDomain[0] !== null ? yDomain[0] : extentY[0], yDomain[1] !== null ? yDomain[1] : extentY[1]]);


  const _zScale = zScale?.range(zRange).domain(zDomain || extentZ);

  const context =  {
      data: data,
      x: _x,
      x2: _x2,
      y: _y,
      z: _z,
      xScale: _xScale,
      yScale: _yScale,
      zScale: _zScale,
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

  console.log(data)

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
      <ReactCakeContext.Provider value={context}>
        {children}
      </ReactCakeContext.Provider>
    </div>
  );
};

function useReactCake() {
  const context = useContext(ReactCakeContext);
  if (!context) {
    throw new Error("Must be used inside ReactCake");
  }
  return context;
}

export { ReactCake , useReactCake};
