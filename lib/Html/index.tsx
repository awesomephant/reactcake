import { type ReactNode } from "react";

interface HtmlProps {
  children?: ReactNode;
}

const Html = ({ children }: HtmlProps) => {
  return (
    <div
      className="reactcake-html"
      style={{
        position: "absolute",
        height: "100%",
        width: "100%",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      {children}
    </div>
  );
};

export default Html;
