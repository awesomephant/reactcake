- Anything you draw past the edges shows up in the padding, the way it does on the other layouts. (https://layercake.graphics/guide#canvas)

from: https://layercake.graphics/guide

- it reverses the default range from [0, height] to [height, 0] in order to match the DOM coordinate system and make drawing easier out of the box.
- The default ranges for each dimension are:

x: [0, width]
y: [height, 0], unless using a scaleBand or scalePoint and it is [0, height]
r: [1, 25]. The min is 1 and not zero because this is a scaleSqrt by default and 0 is not allowed in that type of chart.
z: [0, width]
