import { Fragment } from "react";
import { useReactCake } from "../../../../lib";
import styles from "./styles.module.css";

interface AxisProps {
  position?: "top" | "bottom";
  count?: number;
  format?: (d: unknown) => string;
  label?: string;
  ticksValues?: number | DatumValue[] | ((ticks: unknown[]) => unknown[]);
  showBaseline?: boolean;
  grid?: boolean;
  snapLabels?: boolean;
  tickLength?: number;
}

const AxisX = ({
  ticks,
  showBaseline = true,
  position = "bottom",
  grid = false,
  format = (d) => String(d),
  tickLength = 8,
}: AxisProps) => {
  const { xScale } = useReactCake();

  if (!xScale) return <></>;

  const isBandwidth = typeof xScale.bandwidth === "function";

  const tickVals = Array.isArray(ticks)
    ? ticks
    : isBandwidth
      ? xScale.domain()
      : typeof ticks === "function"
        ? ticks(xScale.ticks())
        : xScale.ticks(ticks);

  const halfBand = isBandwidth ? xScale.bandwidth() / 2 : 0;

  const tickEls = tickVals.map((v) => {
    const x = xScale(v);

    return (
      <Fragment key={`tick-${v.toString()}`}>
        {grid && (
          <div
            className={styles.gridline}
            style={{
              top: 0,
              bottom: 0,
              left: `${x + halfBand}%`,
            }}
          />
        )}
        <div
          className={styles.tick}
          style={{
            left: `${x + halfBand}%`,
            bottom: position === "bottom" ? -tickLength : "auto",
            top: position === "top" ? -tickLength + 1 : "auto",
            height: `${tickLength}px`,
          }}
        >
          <span style={{ height: `${tickLength}px` }} className={styles.tick__mark}></span>
          <span
            className={styles.tick__text}
            style={{
              top: position === "bottom" ? `${tickLength}px` : "auto",
              left: 0,
              bottom: position === "top" ? `${tickLength + 2}px` : "auto",
              transform: `translateX(-50%) ${position === "top" ? "translateY(-50%)" : ""}`,
            }}
          >
            {format(v)}
          </span>
        </div>
      </Fragment>
    );
  });

  return (
    <div
      className={styles.axis}
      style={{
        bottom: position === "bottom" ? 0 : "auto",
        top: position === "top" ? 0 : "auto",
      }}
    >
      {tickEls}
      {showBaseline && (
        <div
          className={styles.baseline}
          style={{
            bottom: position === "bottom" ? 0 : "auto",
            top: position === "top" ? 0 : "auto",
            left: 0,
            right: 0,
          }}
        ></div>
      )}
    </div>
  );
};

export default AxisX;
