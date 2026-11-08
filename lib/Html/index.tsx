import { type ReactNode } from "react";
import { useReactCake } from "../ReactCake";
import { LayoutProps } from "../types";

interface HtmlProps extends LayoutProps {
  children?: ReactNode;
}

const Html = ({ overflow = "visible", children }: HtmlProps) => {
  const { padding } = useReactCake();

  return (
    <div
      className="reactcake-html"
      style={{
        position: "absolute",
        top: `${padding.top}px`,
        left: `${padding.left}px`,
        right: `${padding.right}px`,
        bottom: `${padding.bottom}px`,
        overflow,
      }}
    >
      {children}
    </div>
  );
};

export default Html;
