import { ReactCake, ScaledSvg, Html } from "../../../lib";
import Columns from "../components/Columns";
import { scaleLinear, scaleBand } from "d3-scale"

const data = [
  {year: 2022, value: 12},
  {year: 2023, value: 22},
  {year: 2024, value: 32},
  {year: 2025, value: 15},
  {year: 2026, value: 52}
]

const xScale = scaleBand().paddingInner(.05)

export default function ColumnChart() {
  return (
    <ReactCake data={data} x="year" y="value" yScale={scaleLinear()} xScale={xScale} percentRange={true} yDomain={[0, null]} padding={{ top: 10, left: 10, right: 10, bottom: 10 }}>
    <ScaledSvg>
      <Columns/>
      </ScaledSvg>
      <Html>

      </Html>
  </ReactCake>
  )
}
