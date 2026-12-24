# FlowGrid — Smart Traffic Management System

A front-end-only traffic operations dashboard built using **HTML5, CSS3 and Vanilla JavaScript**.

## Run the project
1. Extract `Smart-Traffic-Management.zip`.
2. Open the folder.
3. Double-click `index.html` (or use VS Code Live Server).
4. No installation, backend, database or build step is required.

## Features
- Dark responsive admin dashboard
- Multi-city intersection directory (Lucknow, Delhi, Mumbai, Bengaluru, Jaipur)
- Simulated live vehicle density and road condition updates
- Signal control: Red / Yellow / Green and optimize-all simulation
- Traffic analytics charts drawn with HTML Canvas
- Sample violation records, search, filters and resolve action
- Add and remove intersections
- Export traffic data as CSV
- LocalStorage persistence and reset demo data
- Live event feed, alerts and mobile navigation

## Important limitations
This is an educational **simulation**, not a live traffic-control product. Vehicle counts, signal phases, alerts and violations are sample/demo data. It does not connect to CCTV, traffic sensors, government systems, GPS feeds or physical traffic lights. Signal controls only change the browser simulation.

## Project structure
```text
Smart-Traffic-Management/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── data.js
    ├── app.js
    └── charts.js
```

## Data storage
The app saves custom intersections, violation status and alerts in the browser's LocalStorage under keys prefixed with `flowgrid_`. Use **Settings → Reset demo data** to restore the original sample records.
