# Nakisa-Style Org Chart Flipbook

Static web app that renders an interactive org tree into printable flipbook pages.
UI is built with OpenUI5 (`sap.m` controls, including card rendering with `sap.m.VBox/HBox/Text`).

## Features
- Nakisa-like card visual style (gray cards, colored left stripe, connectors)
- Click any box to view details in the side panel
- Hard-cap print pagination by people count (`people per page`, default `10`)
- Legacy schema compatibility (`name`, `department`, `title`, `managerId`)

## Run
Open `index.html` in a browser.

Note: OpenUI5 is loaded from CDN (`https://ui5.sap.com`), so internet access is required.

## Input JSON (Rich Schema)

```json
[
  {
    "id": "100",
    "managerId": null,
    "orgUnit": "BOARD HR",
    "title": "HUMAN RESOURCES DIRECTOR II",
    "positionId": "20001576",
    "incumbentName": "Manuela Leanna Mayberry",
    "employmentType": "CLASSIFIED FTE",
    "retireeType": "n/a",
    "grievanceStatus": "Non-Covered",
    "gradeCode": "AG25",
    "multipleManagersCount": 0,
    "statusAccent": "blue"
  }
]
```

### Supported fields
- `id`: unique string/number identifier
- `managerId`: parent id or `null`
- `orgUnit`: org group label
- `title`: position title
- `positionId`: position identifier
- `incumbentName`: assigned person name
- `employmentType`: employment class
- `retireeType`: retiree classification
- `grievanceStatus`: grievance status
- `gradeCode`: pay/grade code
- `multipleManagersCount`: non-zero shows branch info card
- `statusAccent`: `blue`, `yellow`, or `neutral`

## Legacy compatibility mapping
- `name -> incumbentName`
- `department -> orgUnit`
- `title -> title`
- Missing fields default to `n/a` (or equivalent safe default)

## Print behavior
- Pagination is based on manager pages and people-per-page capacity.
- If direct reports exceed capacity, continuation pages repeat the manager.
- Connectors on each printed page are only shown for parent-child links where both nodes are on that same page.

## Edge handling
- Missing managers are reported and those nodes are treated as roots.
- Cycles are detected and reported; cycle edges are skipped.
- Empty input renders an explicit empty state.
