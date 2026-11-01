# ReactCake

ReactCake is an implementation of some central [Layercake](<>) concepts in React.

## Usage

```tsx
import { ReactCake, Html, Svg } from "reactcake";

// Chart components live in your project
import { xScale, yScale, Bars } from "./lib";

const data = [
  { x: 0, y: 1 },
  { x: 1, y: 2 },
  { x: 2, y: 3 },
];

const xScale = scaleLinear();
const xScale = scaleLinear();

return (
  <ReactCake data={data} xScale={xScale} yScale={yScale} x="x" y="y">
    <Html>
      <AxisX></AxisX>
      <AxisY></AxisY>
    </Html>
    <Svg>
      <Bars></Bars>
    </Svg>
  </ReactCake>
);
```

## Concepts

ReactCake provides utility components that provide useful context for drawing data-driven charts, like a coordinate system, data extents and shared margins. Components that draw actual chart elements, like bars and lines, live in your project (or maybe a local component library); ReactCake is completely agnostic to what you render with it.

## Similarities to Layercake

## Differences to Layercake

- Layercake uses Svelte, ReactCake uses React
- ReactCake has fewer features

## Notes

- Anything you draw past the edges shows up in the padding, the way it does on the other layouts. (https://layercake.graphics/guide#canvas)
