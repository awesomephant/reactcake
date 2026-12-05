import { useEffect, useRef, useState } from "react";

type Dimensions = { width: number; height: number };

export function useDimensions<T extends HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  const [dimensions, setDimensions] = useState<Dimensions>({
    width: 100,
    height: 100,
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setDimensions({ width, height });
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, width: dimensions.width, height: dimensions.height };
}
