import { Fragment } from "react";
import { useReactCake } from "../../../../lib";
import styles from "./styles.module.css";

interface AxisYProps {
  position?: "left" | "right";
  format?: (d: unknown) => string;
  label?: string;
  ticks?: number | DatumValue[] | ((ticks: unknown[]) => unknown[]);
  showBaseline?: boolean;
  grid?: boolean;
  showTicks?: boolean;
  snapLabels?: boolean;
  tickGutter: number;
  tickLength?: number;
}

const AxisY = ({
  ticks,
  showBaseline = true,
  grid = true,
  showTicks = true,
  tickLength = 8,
  tickGutter = 3,
  format = (d) => String(d),
}: AxisYProps) => {
  const { yScale } = useReactCake();
  const isBandwidth = typeof yScale.bandwidth === "function";

  const tickVals = Array.isArray(ticks)
    ? ticks
    : isBandwidth
      ? yScale.domain()
      : typeof ticks === "function"
        ? ticks(yScale.ticks())
        : yScale.ticks(ticks);

  const halfBand = isBandwidth ? yScale.bandwidth() / 2 : 0;

  const tickEls = tickVals.map((v, i) => {
    const y = yScale(v);
    return (
      <Fragment key={`tick-${i}`}>
        {grid && y + halfBand > 0 && (
          <div className={styles.gridline} style={{ bottom: `${y + halfBand}%`, left: 0 }}></div>
        )}
        {format(v) !== "" && (
          <div
            className={styles.tick}
            style={{
              width: `${tickLength}px`,
              bottom: `${y + halfBand}%`,
              left: -tickLength,
            }}
          >
            {showTicks && <span className={styles.mark}></span>}
            <span
              className={styles.text}
              style={{ position: "absolute", right: `calc(100% + ${tickGutter}px)` }}
            >
              {format(v)}
            </span>
          </div>
        )}
      </Fragment>
    );
  });

  return (
    <div className={styles.axis} style={{ bottom: 0, top: 0 }}>
      {tickEls}
      {showBaseline && <div className={styles.baseline} style={{ left: 0 }}></div>}
    </div>
  );
};

export default AxisY;
