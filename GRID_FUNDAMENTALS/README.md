## `align-items`

* Works  **inside each grid cell** .
* Controls **how items are placed vertically** within their **own grid area** (row height).
* Affects the  **individual item’s alignment** .

👉 Example:

If each grid row is `100px` tall and your item is only `50px` tall:

* `align-items: start;` → items stick to the top of their cells.
* `align-items: center;` → items are vertically centered in their cells.
* `align-items: end;` → items stick to the bottom of their cells.
* `align-items: stretch;` (default) → items stretch to fill the cell height.


## `align-content`

* Works on the  **entire grid as a whole** .
* Only applies if the grid  **doesn’t take up all the container height** .
* Controls **how the grid tracks (rows) are distributed vertically** inside the container.

👉 Example:

If your container is `600px` tall but the grid rows only use `300px`:

* `align-content: start;` → all rows packed at the top.
* `align-content: center;` → all rows centered in the container.
* `align-content: end;` → all rows packed at the bottom.
* `align-content: space-between;` → first row at the top, last at bottom, others spread out.
* `align-content: space-evenly/space-around;` → rows evenly spaced in the container.
* `align-content: stretch;` (default) → rows stretch to fill container height.
