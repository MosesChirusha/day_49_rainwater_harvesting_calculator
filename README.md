# Day 49 — Rainwater Harvesting Calculator (Environment)

A lightweight, browser-based Rainwater Harvesting Calculator built with HTML, CSS, and vanilla JavaScript. The tool estimates how much rainwater can be collected from a roof based on roof area, rainfall, and collection efficiency, and recommends an appropriate tank size.

This project is part of a practical civic and environmental tools series focused on simple, deployable solutions.

---

## Problem

Rainwater harvesting is widely underutilized because many households, schools, and small institutions do not know how much water they can realistically collect or what tank size they need.

Without estimation tools, planning systems becomes guesswork.

---

## Solution

An interactive calculator that:

- Estimates monthly rainwater harvest from roof area
- Applies collection efficiency factor
- Estimates household daily water needs
- Calculates how many days harvested water can cover
- Recommends storage tank size

All calculations run fully client-side with no backend.

---

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- No frameworks
- No external libraries
- No backend required

---

## How the Calculation Works

Core formula used:

Rainfall (mm) × Roof Area (m²) = Liters of water

Because:
1 mm of rain falling on 1 m² equals 1 liter of water.

Adjusted harvest:

Collected Water = Roof Area × Rainfall × Efficiency%

Household usage estimate:

Daily Need = Number of People × 50 liters

Tank recommendation:

Rounded up to the nearest 500 liters for practical tank sizing.
---