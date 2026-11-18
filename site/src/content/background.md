## Background

ReactCake provides useful context for drawing data-driven charts, like a shared coordinate system, data extents and margins. Components that draw actual chart elements, like bars and lines, live in your project or your own component library; ReactCake is completely agnostic to what you render with it.

It provides sensible defaults and infers as much information as possible from your data, but also exposes fine-grained props to configure things yourself. Its primary use case are custom news graphics.

ReactCake is built on [D3](https://d3js.org/what-is-d3).

### Relationship to Layercake

This project is an attempt to carefully translate the overall approach and development ergonomics of the Layercake framework from Svelte to React. It does not aim for feature parity or identical API surfaces.

### Prior work

- Rich Harris (2020): _[A new technique for making responsive, JavaScript-free charts](https://dev.to/richharris/a-new-technique-for-making-responsive-javascript-free-charts-gmp)_
- Michael Keller + contributors: _[Layercake](https://layercake.graphics/)_
- Rich Harris (2020): _[pancake](https://github.com/Rich-Harris/pancake)_
- Cake image: <a href="https://commons.wikimedia.org/wiki/File:Apple_cake_with_vanilla_ice_cream_2.jpg">W.carter</a>, CC0, via Wikimedia Commons
