---
title: "Welcome to Softwear Lab: A Quick Guide to All 5 Studio Tools"
date: "December 2026"
readingTime: "4 min read"
badge: "Studio Guide"
badgeIcon: "fas fa-table"
author: "Anna (Softwear Lab)"
avatar: "https://avatars.githubusercontent.com/u/5852683?v=4"
tags: ["SoftwearLab", "MachineKnitting", "BrotherKH930", "KnittingTools", "OpenSource"]
slug: "welcome-to-softwear-lab-tools"
excerpt: "A brief tour of all five free, browser-based knitting tools in Softwear Lab — from garment shaping and punchcard scanning to pixel alphabets, chart generation, and KH-930 stitch recipes."
ctaTitle: "Jump into the Interactive Studio"
ctaDesc: "Every tool runs directly in your browser with no installs, no accounts, and live EN/PL and theme sync."
ctaTool: "shaping"
ctaText: "Open Tool Studio"
---

> **Work in progress:** These tools are under active development and can still contain errors. If you spot a bug or see something you'd like changed, send me a DM on [Instagram (@softwear.lab)](https://instagram.com/softwear.lab) or [open an issue on GitHub](https://github.com/softwear-lab/machine-knitting-workspace/issues/new).

Welcome to **Softwear Lab** — a growing suite of free, open-source browser tools built for hand knitters and vintage knitting machine makers. Everything runs locally in your browser with no installs and no accounts, shares a single **EN / PL** language and **Light / Dark** theme switch, and lets you pass patterns from one tool to the next.

Here is a quick tour of all five tools available in the Studio switcher above, with a real use case for each.

## 1. Garment Shaping Calculator

Turn your swatch gauge and measurements into Brother needle positions (`L` / `R` of `0`) and checkable row-counter (`RC`) schedules without wrestling with spreadsheets. Includes dedicated modes for flat single-bed **Socks** (with short-row heel and toe), **Hoods / Balaclavas**, linear **Tapers** (sleeves, waist, raglan), **Short-Row Shoulders**, and **Curved Armholes & Necklines**.

![Garment Shaping Calculator showing a flat single-bed EU 39–40 sock blueprint across needles L28–R28 with a checkable Brother row-counter schedule](./blog/images/shaping-calculator.png)
*Use case: Planning a cuff-down flat single-bed sock (EU 39–40, 28×38 gauge) with needle-bed markings and a step-by-step Brother RC checklist.*

[Open Garment Shaping Calculator in Studio ->](#shaping)

## 2. Knitting Chart Generator

Convert photos, pixel art, or scanned motifs into stitch-by-stitch knitting charts calibrated to real knit gauge proportions (since knit stitches are wider than they are tall). Supports K-Means palette reduction, dithering, Fair Isle & AYAB lace workflows, yarn usage estimates, and exports to PNG, 1-bit KH-930 bitmaps, SVG, Excel, and PDF.

![Knitting Chart Generator converting a 4-color Nordic star motif into a 64×64 stitch chart with grid outlines and export options](./blog/images/chart-generator.png)
*Use case: Turning a Nordic star motif into a 4-color, 64×64 stitch Fair Isle chart with grid outlines, yarn summary, and PNG / PDF / XLS exports.*

[Open Knitting Chart Generator in Studio ->](#knitting)

## 3. Punchcard Scanner

Rescue physical 24-stitch knitting punchcards, cross-stitch charts, and crochet filet grids directly from a photo or scan. The in-browser computer-vision pipeline automatically detects corners and grid dimensions, unwarps skewed or curved pages, lets you toggle individual cells by hand, and exports clean 1-to-1 pixel 1-bit PNGs.

![Punchcard Scanner auto-detecting corners on a 24×40 vintage knitting punchcard and rendering a bit-exact 1-bit grid preview side by side](./blog/images/punchcard-scanner.png)
*Use case: Auto-detecting a 24×40 punchcard contour from a photo, inspecting the rectified 1-bit grid side by side, and sending it straight to Chart Generator.*

[Open Punchcard Scanner in Studio ->](#punchcard)

## 4. Bitmap Alphabet Typesetter

Typeset names, dates, labels, and multi-line phrases into bit-exact 1-bit knitting charts using **58 built-in pixel fonts** digitized from vintage needlework books (including Polish diacritics). Preview knitted gauge aspect ratios, spot long Fair Isle floats early, and export numbered Brother-style charts or horizontally mirrored KH-930 transfer bitmaps.

![Bitmap Alphabet Typesetter rendering Softwear Lab in Small Script 7 on a numbered 58×25 Brother grid with Polish diacritics bar and KH-930 export](./blog/images/alphabet-typesetter.png)
*Use case: Typesetting a two-line label ("Softwear Lab") in a vintage 7-row script font on a numbered 58×25 Brother grid ready for 1-bit KH-930 export.*

[Open Bitmap Alphabet Typesetter in Studio ->](#alphabet)

## 5. KH-930 Stitch Library

A curated reference gallery of **14 stitch structures** for the **Brother KH-930** main bed and **KR-850** ribber, written with original electronics in mind. Each entry pairs a visual SVG swatch with carriage settings, needle-bed diagrams, step-by-step knitting notes, and downloadable 1-bit KH-930 pattern files.

![Brother KH-930 and KR-850 Stitch Library showing SVG texture swatches for Waffle Stitch, Fisherman's Rib, English Rib, Milano, and Ottoman rib](./blog/images/stitch-library.png)
*Use case: Browsing double-bed and single-bed stitch textures by technique, ROM pattern number, or downloadable 1-bit chart availability.*

[Open KH-930 Stitch Library in Studio ->](#stitches)

## How the Tools Work Together

You can use each tool standalone or chain them inside the hub:

> **Example workflow:**
> 1. Digitize a vintage card in **Punchcard Scanner** or typeset lettering in **Alphabet Typesetter**.
> 2. Click **Open in Chart Generator** to send the 1-bit pattern straight into the chart editor for gauge previews, tiling, or multi-format export.
> 3. Pair the motif with **Garment Shaping Calculator** to map your stitch and row counts onto a sweater, hood, or pair of socks — and browse **Stitch Library** whenever you want a new fabric texture.
