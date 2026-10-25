---
layout: "../layouts/Base.astro"
---

# ReactCake

ReactCake is an implementation of some central [Layercake](https://layercake.graphics/) concepts in React.

## Installation

## Usage

```tsx
import { ReactCake, Html, Svg } from "reactcake";

// Chart components live in your project
import { xScale, yScale, Bars } from "./lib";

const data = [{}];

const xKey = "date";
const yKey = "value";
const xScale = scaleTime();
const xScale = scaleLinear();

return (
  <ReactCake data={data} xScale={xScale} yScale={yScale} x={xKey} y={yKey}>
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

### Relationship to Layercake

- Layercake uses Svelte, ReactCake uses React
- ReactCake has fewer features
- This project is not affiliated with Layercake

### Prior work

- https://dev.to/richharris/a-new-technique-for-making-responsive-javascript-free-charts-gmp
- https://github.com/Rich-Harris/pancake
