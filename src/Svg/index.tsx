import { ReactNode, useContext } from "react";
import Context from "../ReactCake/context";

interface SvgProps {
  children?: ReactNode;
}

const Svg = ({ children }: SvgProps) => {
  const { padding, width, height } = useContext(Context);
  return (
    <svg
      className="ig-svg-chart__svg"
      preserveAspectRatio="none"
      height="100%"
      width="100%"
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", top: 0, left: 0, bottom: 0, right: 0 }}
    >
      <g transform={`translate(${padding.left} ${padding.top})`}>{children}</g>
    </svg>
  );
};

export default Svg;
