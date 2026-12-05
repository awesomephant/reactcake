import { useReactCake } from "../../../lib";

export default function Columns() {
  const { data, x, xGet, yGet, xScale, xDomain } = useReactCake();
  return (
    <g className="column-group">
      {data?.map((d) => {
        const valueY = yGet(d);
        const xGot = xGet(d);
        const xPos = Array.isArray(xGot) ? xGot[0] : xGot;
        const colWidth = xScale.bandwidth ? xScale.bandwidth() : 20;

        return (
          <rect
            key={x(d)}
            x={xPos}
            y={100 - valueY}
            width={colWidth}
            height={valueY}
            stroke="currentColor"
            fill="none"
          />
        );
      })}
    </g>
  );
}
