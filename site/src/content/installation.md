### Installation

```bash
npm install --save @awesomephant/reactcake
```

### Usage

```tsx
import { ReactCake, Html, Svg } from "@awesomephant/reactcake";
import { scaleLinear, scaleBand } from "d3-scale";

// Chart components live in your project
import { xScale, yScale, Bars } from "./lib";

const data = [
  { year: 2024, value: 32 },
  { year: 2025, value: 15 },
  { year: 2026, value: 52 },
];

// Use any d3 scale
const xScale = scaleBand();
const yScale = scaleLinear();

// Build charts declaratively
return (
  <ReactCake data={data} x="year" y="value" xScale={xScale} yScale={yScale}>
    <Html>
      <AxisX />
      <AxisY />
    </Html>
    <Svg>
      <Bars />
    </Svg>
  </ReactCake>
);
```
