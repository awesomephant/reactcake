import { type ReactNode } from "react";
import { useReactCake } from "../ReactCake";

interface SvgProps {
  overflow?: "visible" | "hidden";
  children?: ReactNode;
}

const Svg = ({ children, overflow = "hidden" }: SvgProps) => {
  const { padding } = useReactCake();
  return (
    <svg
      className="reactcake-svg"
      preserveAspectRatio="none"
      height={`calc(100% - ${padding.top}px - ${padding.bottom}px`}
      width={ `calc(100% - ${padding.left}px - ${padding.right}px`}
      viewBox="0 0 100 100"
      style={{
        position: "absolute",
        top: `${padding.top}px`,
        left: `${padding.left}px`,
        overflow: overflow,
      }}
    >
      {children}
    </svg>

  );
};

export default Svg;
