# Drivetrain 3D viewer

An interactive 3D model of the drivetrain, for visual reference. It shows how the parts
go together, how each one is fixed, and which parts carry the rover's weight.

It is not the design. Sizes and positions follow the
[Drivetrain Frame Design](../docs/frame-design.md), but shapes are simplified and welds
are not drawn. The CAD files in [`../cad/`](../cad) are the design.

## Opening it

- **Online:** <https://heis-kamikaze.github.io/Project-215/mechanical/3d-viewer/>, once
  GitHub Pages is switched on for the repository (see below).
- **From a copy of the repository:** open `index.html` in Chrome, Edge or Firefox. It
  needs no internet connection and nothing has to be installed.

## What it does

| Feature | How |
| --- | --- |
| Turn, zoom and move the model | Drag, scroll, right-drag |
| See how a part is fixed | Hover over it |
| See a part's material, size, fixings and what it carries | Click it, or pick it from the parts list |
| Exploded view | Drag the slider at the bottom |
| Look inside a motor mount | **Cut-away** slices the model through the front axle |
| See which parts carry the wheel load, in order | **Load path** |
| Main dimensions | **Dimensions** |
| Name the parts on screen | **Labels** |
| Hide a group of parts | Untick it in the parts list |

A link can open the viewer in a particular state. Add any of these to the address:

| Addition | Effect |
| --- | --- |
| `?explode=1` | Fully exploded. Any value from 0 to 1 |
| `&labels=1`, `&dims=1`, `&cut=1`, `&load=1` | Switch that overlay on |
| `&view=front` | Camera view: `iso`, `front`, `side`, `top` or `under` |
| `&part=bracket` | Select a part, by its name in `js/parts.js` |
| `&tab=load` | Open a side panel: `parts`, `load` or `about` |

For example, `index.html?explode=1&labels=1` opens the labelled exploded view.

## Files

| File | Contents |
| --- | --- |
| `index.html` | The page |
| `css/style.css` | Its appearance |
| `js/parts.js` | Every dimension, and every part's description, fixings and load role |
| `js/model.js` | The geometry, built from the dimensions in `parts.js` |
| `js/app.js` | The camera, hover and selection, exploded view, cut-away and load path |
| `lib/` | three.js, version 0.147, MIT licence. Kept here so that the page works offline |

## Changing it

To change a dimension or a description, edit `js/parts.js`. The tube positions, floor
size, motor height and wheel size are all in the `dims` block at the top, and the model
follows them.

To change a shape or add a part, edit `js/model.js`. Each part is added with one call to
`part(...)`, which names it, says how far it moves in the exploded view, and builds its
shape from boxes, cylinders and tubes.

When the frame design changes, change `js/parts.js` to match, so that the viewer and the
document do not disagree.

Parts marked "to confirm" in the viewer are drawn at typical sizes. Replace their sizes
when the real parts have been measured.

## Switching on GitHub Pages

The repository owner does this once:

1. On GitHub, open the repository's **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the **main** branch and the **/ (root)** folder, and save.

After a minute or two the viewer is served at the address above. The empty `.nojekyll`
file in the root of the repository tells GitHub to serve the files as they are.
