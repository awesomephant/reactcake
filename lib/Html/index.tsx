import { type ReactNode } from "react";
import { useReactCake } from "../ReactCake";
import { LayoutProps } from "../types";

interface HtmlProps extends LayoutProps {
  children?: ReactNode;
}

const Html = ({
  overflow = "visible",
  zIndex,
  label,
  labelledBy,
  describedBy,
  children,
}: HtmlProps) => {
  const { padding } = useReactCake();

  return (
    <div
      className="reactcake-html"
      aria-label={labelledBy}
      aria-describedby={describedBy}
      role={label ? "figure" : "none"}
      style={{
        position: "absolute",
        top: `${padding.top}px`,
        left: `${padding.left}px`,
        right: `${padding.right}px`,
        bottom: `${padding.bottom}px`,
        overflow,
        zIndex,
      }}
    >
      {children}
    </div>
  );
};

export { Html, type HtmlProps };
