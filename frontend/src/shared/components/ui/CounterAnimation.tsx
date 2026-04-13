import { useEffect, useState } from "react";
import { animate } from "framer-motion";

interface CounterAnimationProps {
  value: number;
  format?: "number" | "percent";
}

export const CounterAnimation = ({
  value,
  format = "number",
}: CounterAnimationProps) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate(value) {
        setDisplayValue(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span className="tabular-nums">
      {displayValue.toLocaleString("ru-RU")}
      {format === "percent" && "%"}
    </span>
  );
};
