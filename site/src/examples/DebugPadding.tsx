import { useReactCake } from "../../../lib";

export default function DebugPadding() {
  const { padding } = useReactCake();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        boxShadow: `${padding.right}px 0 var(--blue-20), 0 ${padding.bottom}px  var(--blue-20), 0 ${-padding.top}px  var(--blue-20), -${padding.left}px 0  var(--blue-20)`,
      }}
    ></div>
  );
}
