import { useReactCake } from "../../../lib";

export default function DebugPadding() {
  const { padding } = useReactCake();
  const fill = "rgba(125,125,105,.1)";
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        boxShadow: `${padding.right}px 0 ${fill}, 0 ${padding.bottom}px ${fill}, 0 ${-padding.top}px  ${fill}, -${padding.left}px 0  ${fill}`,
      }}
    ></div>
  );
}
