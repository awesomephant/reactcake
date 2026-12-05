import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { extent } from "d3-array";

import { useDimensions } from "../hooks/useDimensions";
import type { ScaleLike, ContextValue, DomainLike, Accessor } from "../types";

const ReactCakeContext = createContext<ContextValue>(null);

type RangeLike = [number, number];

interface ReactCakeProps {
  data: object[];
  /**
   * The key in each row of data that corresponds to the x-field
   */
  x?: Accessor;
  x2?: Accessor;
  y?: Accessor;
  z?: Accessor;
  flatData?: object[];
  /**
   * Sets the chart area padding in pixels following the {@link https://gist.github.com/mbostock/3019563 | D3 margin convention}. All values default to `0`.
   */
  padding?: {
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  };
  xScale?: ScaleLike;
  xRange?: RangeLike;
  x2Range?: RangeLike;
  xDomain?: DomainLike;
  x2Domain?: DomainLike;
  x2Scale?: ScaleLike;
  yScale?: ScaleLike;
  yRange?: RangeLike;
  yDomain?: DomainLike;
  zScale?: ScaleLike;
  zRange?: RangeLike;
  zDomain?: DomainLike;
  /**
   * CSS property/value pairs applied to the container element.
   */
  style?: CSSProperties;
  /**
   * Sets ranges to `[0, 100]` for SSR
   */
  percentRange?: boolean;
  children?: ReactNode;
}

/**
 * Top-level container element for your chart.
 */
const ReactCake = ({
  data = [],
  flatData,
  x,
  x2,
  y,
  z,
  xDomain = [null, null],
  xRange,
  yDomain = [null, null],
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
  const { ref: containerRef, width: containerWidth, height: containerHeight } = useDimensions();

  const _padding = { left: 0, top: 0, right: 0, bottom: 0, ...padding };

  const _x = typeof x === "string" ? (d) => d[x] : x;
  const _x2 = typeof x2 === "string" ? (d) => d[x2] : x2;
  const _y = typeof y === "string" ? (d) => d[y] : y;
  const _z = typeof z === "string" ? (d) => d[z] : z;

  const xIsBandscale = xScale && typeof xScale.bandwidth === "function";
  const yIsBandscale = yScale && typeof yScale.bandwidth === "function";
  const zIsBandscale = zScale && typeof zScale.bandwidth === "function";

  const width = Math.max(0, percentRange ? 100 : containerWidth - _padding.left - _padding.right);
  const height = Math.max(0, percentRange ? 100 : containerHeight - _padding.top - _padding.bottom);

  const extentX = xIsBandscale
    ? Array.from(new Set(data.map((d) => _x(d))))
    : extent(flatData || data, _x);

  const extentY = yIsBandscale
    ? Array.from(new Set(data.map((d) => _y(d))))
    : extent(flatData || data, _y);

  const extentZ = zIsBandscale
    ? Array.from(new Set(data.map((d) => _z(d))))
    : extent(flatData || data, _z);

  const _xDomain = xIsBandscale
    ? extentX
    : [
        xDomain[0] && xDomain[0] !== null ? xDomain[0] : extentX[0],
        xDomain[1] && xDomain[1] !== null ? xDomain[1] : extentX[1],
      ];

  const _xScale = xScale?.range(xRange || [0, width]).domain(_xDomain);

  const _yDomain = [
    yDomain[0] !== undefined && yDomain[0] !== null ? yDomain[0] : extentY[0],
    yDomain[1] !== undefined && yDomain[1] !== null ? yDomain[1] : extentY[1],
  ];

  const _yScale = yScale?.range(yRange || [0, height]).domain(_yDomain);

  const _zDomain = zDomain || extentZ;
  const _zScale = zScale?.range(zRange).domain(_zDomain);

  const context = {
    data: data,
    x: _x,
    x2: _x2,
    y: _y,
    z: _z,
    xScale: _xScale,
    xDomain: _xDomain,
    yScale: _yScale,
    yDomain: _yDomain,
    zScale: _zScale,
    zDomain: _zDomain,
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
      <ReactCakeContext.Provider value={context}>{children}</ReactCakeContext.Provider>
    </div>
  );
};

function useReactCake() {
  const context = useContext(ReactCakeContext);
  if (!context) throw new Error("Must be used inside ReactCake");
  return context;
}

export { ReactCake, useReactCake, type ReactCakeProps };
