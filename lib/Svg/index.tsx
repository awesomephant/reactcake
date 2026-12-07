import { type ReactNode } from "react";
import { useReactCake } from "../ReactCake";
import { LayoutProps } from "../types";

interface SvgProps extends LayoutProps {
  /**
   * Sets the contents of the `<title>` tag
   */
  title?: string;
  children?: ReactNode;
}

const Svg = ({ children, title, overflow = "hidden", className = "", zIndex }: SvgProps) => {
  const { padding } = useReactCake();
  return (
    <svg
      className={["reactcake-svg", className].join(" ")}
      preserveAspectRatio="none"
      height="100%"
      width="100%"
      viewBox={`0 0 100 100`}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        overflow: overflow,
        zIndex,
      }}
    >
      {title && <title>{title}</title>}
      <g transform={`translate(${padding.left} ${padding.top})`}>{children}</g>
    </svg>
  );
};

export { Svg, type SvgProps };
