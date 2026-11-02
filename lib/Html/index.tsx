import { type ReactNode } from "react";
import { useReactCake } from "../ReactCake";

interface HtmlProps {
  children?: ReactNode;
}

const Html = ({ children }: HtmlProps) => {
  const { padding } = useReactCake();

  return (
    <div
      className="reactcake-html"
      style={{
        position: "absolute",
        top: padding.top,
        left: padding.left,
        right: padding.right,
        bottom: padding.bottom,
      }}
    >
      {children}
    </div>
  );
};

export default Html;
