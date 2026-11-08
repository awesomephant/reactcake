import { ReactCake, ScaledSvg, Html } from "../../../lib";
import AxisX from "./AxisX/AxisX";
import AxisY from "./AxisY";
import Columns from "./Columns";
import { scaleLinear, scaleBand } from "d3-scale";
import { max } from "d3-array";
import DebugPadding from "./DebugPadding";

const data = [
  { year: 2021, value: 18 },
  { year: 2022, value: 12 },
  { year: 2023, value: 22 },
  { year: 2024, value: 32 },
  { year: 2025, value: 15 },
  { year: 2026, value: 52 },
];

const xScale = scaleBand().paddingInner(0.1).paddingOuter(0.2);
const yKey = "value";

export default function ColumnChart() {
  return (
    <ReactCake
      data={data}
      x="year"
      y={yKey}
      yScale={scaleLinear()}
      xScale={xScale}
      percentRange={true}
      yDomain={[0, max(data, (d) => d[yKey]) + 5]}
      padding={{ top: 10, left: 35, right: 10, bottom: 30 }}
    >
      <Html overflow="visible">
        <DebugPadding />
        <AxisX grid ticks />
        <AxisY grid ticks={3} />
      </Html>
      <ScaledSvg overflow="hidden">
        <Columns />
      </ScaledSvg>
    </ReactCake>
  );
}
