## Background

ReactCake provides useful context for drawing data-driven charts, like a coordinate system, data extents and shared margins. Components that draw actual chart elements, like bars and lines, live in your project (or maybe a local component library), ReactCake is completely agnostic to what you render with it.

It provides sensible defaults and infers as much information as possible from your data, but also exposes fine-grained props to configure things yourself. It's primary use case are custom news graphics.

ReactCake is built on [D3](https://d3js.org/what-is-d3).

### Relationship to Layercake

This project is an attempt to carefully translate the overall approach and development ergonomics of the Layercake framework from Svelte to React. It does not aim for feature parity or identical API surfaces.


### Prior work

- Rich Harris (2020): *[A new technique for making responsive, JavaScript-free charts](https://dev.to/richharris/a-new-technique-for-making-responsive-javascript-free-charts-gmp)*
- Michael Keller + contributors: *[Layercake](https://layercake.graphics/)*
- Rich Harris (2020): *[pancake](https://github.com/Rich-Harris/pancake)*
