import { useContext } from "react";
import { Context } from "../ReactCake/";
import { type ContextValue } from "../ReactCake/types";

export default function GanttChart({ currentStep = null, highlight, maxDate, maxLegalDate }) {
  const { x2, xGet, yGet, data, xScale, yScale, zGet } = useContext<ContextValue>(Context);

  const scaledData = data.map((d, i) => {
    const _maxDate =
      d.kind === "construction" && maxLegalDate ? Math.min(maxLegalDate, maxDate) : maxDate;

    const _x2 = x2(d) > _maxDate ? _maxDate : x2(d);

    const fromStep = d.from_step || i;
    const isActive = currentStep >= fromStep;

    return {
      ...d,
      width: isActive ? xScale(_x2) - xGet(d) : 0,
    };
  });

  return scaledData.map((d, i) => {
    const x1 = xGet(d);
    const y = yGet(d);

    return (
      <rect
        key={`gantt-${i}`}
        x={x1}
        y={y}
        width={d.width}
        height={yScale.bandwidth()}
        fill={zGet(d) || "lightgray"}
        className={`gantt-block ${currentStep > -1 && highlight[currentStep].includes(i) ? "current" : ""}`}
      ></rect>
    );
  });
}
