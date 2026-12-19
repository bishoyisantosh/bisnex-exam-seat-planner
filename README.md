# Exam Seat Planner

Interleave class groups in a room and identify unavoidable neighbouring conflicts. Print the seating arrangement or export a CSV.

Part of the **BISNEX** practical technology portfolio maintained on [Santosh Bishoyi's GitHub](https://github.com/bishoyisantosh). This is an AI-assisted learning project, intended to demonstrate a useful real-world workflow.

## How to use

1. Download this repository using **Code → Download ZIP**, or clone it.
2. Extract the files and open `index.html` in a modern web browser.
3. Enter unique class/roll pairs and room size. Generate, review, print or export the seating grid.
4. Review the sample inputs first, then replace them with your own appropriate data.

No installation, API key, internet connection or server is needed after downloading the files.

## How it works

A deterministic greedy interleaving algorithm; class conflicts are counted and disclosed.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Responsive, accessible interface and sample data |
| `logic.js` | Core calculations and algorithms |
| `app.js` | UI, validation messages and output |
| `test.cjs` | Automated logic tests |

## Tests

Run `node test.cjs` with a modern Node.js installation. The tests cover normal cases and selected edge cases. You can also use the example input in the browser for a manual walkthrough.

## Limitations and responsible use

A greedy heuristic is not guaranteed to find the globally optimal arrangement. A conflict means a same-class neighbour horizontally or vertically.

The app processes input in the browser and has no backend or tracking. It is a portfolio prototype, not a production or certified application. Review the output and confirm it is appropriate for your workflow.

## Portfolio

[Santosh Bishoyi](https://github.com/bishoyisantosh) · BISNEX (Tech · Education · Solutions)
