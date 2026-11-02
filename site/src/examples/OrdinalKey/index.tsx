import { useContext } from "react";
import { Context } from "../ReactCake/";
import { type ContextValue } from "../ReactCake/types";

interface OrdinalKeyProps {
  shape?: "square" | "circle" | "line";
  capitalise?: boolean;
  format?: ((s: string | number) => string) | Record<string | number, string>;
  align?: "start" | "center" | "end";
  sort?: string[];
}

function cap(s: string) {
  return String(s).replace(/^\w/, (d) => d.toUpperCase());
}

export default function OrdinalKey({
  shape = "square",
  align = "start",
  sort = [],
  format,
  capitalise = true,
}: OrdinalKeyProps) {
  const { zDomain, zScale } = useContext<ContextValue>(Context);

  function displayName(val: string | number): string {
    if (format) {
      return typeof format === "function" ? format(val) : format[val] || val;
    }
    return capitalise === true ? cap(String(val)) : val;
  }

  return (
    <div className="ordinal-key" style={{ justifyContent: align === "end" ? "flex-end" : align }}>
      {zDomain
        .sort((a, b) => sort.indexOf(b.kind) - sort.indexOf(a.kind))
        .map((d) => {
          return (
            <div className="key-item" key={d}>
              <div
                className={`chip chip__${shape}`}
                style={{
                  background:
                    shape === `line`
                      ? `linear-gradient(-45deg, var(--color-pageFill) 40%, ${zScale(d)} 41%, ${zScale(d)} 59%, var(--color-pageFill) 60%)`
                      : zScale(d),
                }}
              ></div>
              <p className="name">{displayName(d)}</p>
            </div>
          );
        })}
    </div>
  );
}
