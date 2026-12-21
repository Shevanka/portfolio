---
title: UAV Ground Control Station Simulator
order: 3
tier: featured
meta: Solo project · Python desktop · 2026 · 104 tests, 85% coverage
summary: A simulated drone sends live telemetry over UDP; a desktop ground station receives it, checks every packet and raises alerts for low battery, altitude limits and lost connection.
points:
  - Non-blocking UDP receiver feeding a Qt interface through thread-safe signals.
  - Schema and range validation for each packet, plus a 5-second heartbeat timeout.
  - Fault-injection panel to trigger failures on purpose and watch the alerts react.
stack: [Python, PySide6, UDP, pytest]
repo: https://github.com/Shevanka/uav-gcs-simulator
images:
  - src: ../../assets/projects/uav-dashboard.png
    alt: Ground station dashboard with flight state, battery level, a GPS flight path chart, altitude and battery history and the alert log.
---
