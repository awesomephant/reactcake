import { type ReactNode } from "react";
import { useReactCake } from "../ReactCake";
import { LayoutProps } from "../types";

interface ScaledSvgProps extends LayoutProps {
  /**
   * Sets the contents of the <title> tag
   */
  title?: string;
  children?: ReactNode;
}

const ScaledSvg = ({
  children,
  label,
  labelledBy,
  describedBy,
  title,
  overflow = "visible",
  zIndex,
  className = "",
}: ScaledSvgProps) => {
  const { padding } = useReactCake();

  return (
    <>
      <style>{`.reactcake-scaled-svg * { vector-effect: non-scaling-stroke;}`}</style>
      <svg
        className={["reactcake-scaled-svg", className].join(" ")}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        role={label ? "figure" : "none"}
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          top: `${padding.top}px`,
          left: `${padding.left}px`,
          overflow: overflow,
          zIndex,
          width: `calc(100% - ${padding.left}px - ${padding.right}px)`,
          height: `calc(100% - ${padding.top}px - ${padding.bottom}px)`,
        }}
      >
        {title && <title>{title}</title>}
        {children}
      </svg>
    </>
  );
};

export { ScaledSvg, type ScaledSvgProps };
