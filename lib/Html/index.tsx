import { type ReactNode } from "react";
import { useReactCake } from "../ReactCake";
import { LayoutProps } from "../types";

interface HtmlProps extends LayoutProps {
  /**
   * Sets the HTML `role` attribute
   */
  role?: string;
  children?: ReactNode;
}

const Html = ({
  overflow = "visible",
  zIndex,
  label,
  labelledBy,
  describedBy,
  children,
  role = "figure",
  className = "",
}: HtmlProps) => {
  const { padding } = useReactCake();

  return (
    <div
      className={["reactcake-html", className].join(" ")}
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      role={role}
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
