---
title: "dance! - a 36-key wireless ergonomic keyboard powered by ZMK"
date: 2023-11-13
updated: 2026-04-24
url: /dance/
description: "A split, wireless-only 36-key keyboard I designed, with its own ZMK shield, keymap, and two and a half years of firmware experiments."
image: "/dance.jpg"
---

- [dance! hardware on GitHub](https://github.com/chase-hunter/dance)
- [Stable firmware (zmk-config-dance)](https://github.com/chase-hunter/zmk-config-dance)
- [Feature testing firmware (zmk-config-dancetrials)](https://github.com/chase-hunter/zmk-config-dancetrials)

## Overview

dance! is a split, wireless-only, 36-key keyboard I designed for comfort and efficiency. Splitting the board in two lets each hand sit at a natural width and angle, and cutting it down to 36 keys means every key is within a finger's reach of home row. Less reaching, less strain.

The hardware is only half of it. The other half is the firmware: a custom ZMK shield, a keymap I've reworked many times, and a separate "trials" repository where I've spent the last couple of years testing new features before they're allowed onto the keyboard I use every day.

## The hardware

dance! is derived from [temper](https://github.com/raeedcho/temper) by raeedcho, adjusted to fit my hands.

- 3x5 split layout with 36 keys
- Choc spacing, with hot-swap sockets for Kailh Choc low-profile switches
- Sweep-style column stagger (with minor adjustments) and a Corne-style thumb cluster
- Reversible PCB, so one design builds both halves
- nice!nano controllers, so each half is wireless on its own battery
- nice!view display support

The board was designed in KiCad, and the design files are in the hardware repo.

<figure class="fig-land"><a href="/projects/dance/3d-raytraced.webp"><img src="/projects/dance/3d-raytraced-sm.webp" width="820" height="568" loading="lazy" alt="Raytraced 3D render of the dance! PCB in black with gold pads and white silkscreen, showing 18 switch footprints, the nice!nano footprint and a dancing figure in the silkscreen" /></a><figcaption>A raytraced render of the finished board in the KiCad 3D viewer.</figcaption></figure>

## Designing the PCB

The board started from the temper layout and was reworked in KiCad 7: a column stagger tuned to my fingers, a Corne-style thumb arc, and a silkscreen that's unmistakably mine. Here's how it fits together, layer by layer.

### One board, both halves

The most important decision was making the PCB **reversible**. The same board, flipped over, builds either half, so there is one design to get right and one order to place. The front is labeled `LEFT! <-` and the back `RIGHT! ->`, so it's always clear which side is up during assembly.

Reversibility touches every part of the layout:

- **Switch sockets.** Each of the 18 switch positions uses a reversible Kailh PG1350 (Choc) hot-swap socket footprint, with pads on both faces so the socket can be soldered to whichever side faces down.
- **Diodes.** The diode footprint accepts either a surface-mount or a through-hole part.
- **Controller.** The nice!nano footprint has rows of solder jumpers beside it. Bridging the jumpers on one side or the other routes the controller's pins correctly whichever way the board is facing.
- **Everything else.** The power switch, reset button, battery pads and nice!view header are all reversible footprints too.

<div class="figs figs-natural">
  <figure><a href="/projects/dance/pcb-front-silk.webp"><img src="/projects/dance/pcb-front-silk-sm.webp" width="820" height="636" loading="lazy" alt="KiCad front assembly view of the dance! PCB showing switch outlines SW1 to SW18, the nice!nano and nice!view outlines, LEFT label and a dancing figure in silkscreen" /></a><figcaption>The front: the left half, with the dancing figure and the controller outline.</figcaption></figure>
  <figure><a href="/projects/dance/pcb-back-silk.webp"><img src="/projects/dance/pcb-back-silk-sm.webp" width="820" height="629" loading="lazy" alt="KiCad back assembly view of the dance! PCB, flipped, showing the same switch positions mirrored with a RIGHT label" /></a><figcaption>The back, flipped: the same board read as the right half.</figcaption></figure>
</div>

### Placement

Placing 18 switches and 18 diodes by hand to a precise stagger is slow and error-prone, so I used the [kbplacer](https://github.com/adamws/kicad-kbplacer) plugin for KiCad, which positions switches and diodes from a keyboard layout and keeps their spacing exact. The thumb keys sit on their own angles, fanning out from the bottom of the board, and the nice!nano sits upright in the top corner next to the inner column, with the battery pads between its pin rows and the power switch and reset button just below it.

Seven mounting holes, labeled h1 to h7 on the silkscreen, sit in the gaps between switches.

### Routing

The keys are wired as a matrix: each half scans 4 rows and 5 columns, with one diode per switch so pressing several keys at once is read correctly. The pad labels in the close-ups (`row0` to `row3`, `col0` to `col4`) are those matrix lines.

It's a two-layer, 1.6 mm board, and every one of its 768 track segments is 0.25 mm wide. The columns run mostly vertically on the front copper and the rows mostly horizontally on the back, with 117 vias stitching the two layers together where a trace has to cross. In total it ties together 566 pads across 42 nets.

<figure class="fig-land"><a href="/projects/dance/pcb-routing-front.webp"><img src="/projects/dance/pcb-routing-front-sm.webp" width="820" height="636" loading="lazy" alt="Front copper routing of the dance! PCB in red, with column traces running vertically between switch footprints" /></a><figcaption>Front copper: the columns, running mostly vertically.</figcaption></figure>

<figure class="fig-land"><a href="/projects/dance/pcb-routing-back.webp"><img src="/projects/dance/pcb-routing-back-sm.webp" width="820" height="636" loading="lazy" alt="Back copper routing of the dance! PCB in blue, with row traces running horizontally across the board" /></a><figcaption>Back copper: the rows, running mostly horizontally.</figcaption></figure>

Both layers are then filled with a ground pour, which gives every signal a solid return path and leaves very little bare board.

<div class="figs figs-natural">
  <figure><a href="/projects/dance/pcb-front-copper.webp"><img src="/projects/dance/pcb-front-copper-sm.webp" width="820" height="636" loading="lazy" alt="The dance! PCB with the front copper layer active, showing a red ground pour filling the board around switches and traces" /></a><figcaption>Front copper with the ground pour.</figcaption></figure>
  <figure><a href="/projects/dance/pcb-back-copper.webp"><img src="/projects/dance/pcb-back-copper-sm.webp" width="820" height="636" loading="lazy" alt="The dance! PCB with the back copper layer active, showing a blue ground pour around the row traces" /></a><figcaption>Back copper with the ground pour.</figcaption></figure>
</div>

### Up close

<div class="figs figs-natural">
  <figure><a href="/projects/dance/pcb-controller.webp"><img src="/projects/dance/pcb-controller-sm.webp" width="739" height="1039" loading="lazy" alt="Close-up of the nice!nano footprint in KiCad with numbered pins, reversible solder jumpers, the nice!view header, power switch and reset button" /></a><figcaption>The controller area: nice!nano pins, the reversing jumpers, the nice!view header, power switch and reset.</figcaption></figure>
  <figure><a href="/projects/dance/pcb-switch.webp"><img src="/projects/dance/pcb-switch-sm.webp" width="634" height="634" loading="lazy" alt="Close-up of several switch footprints in KiCad with hot-swap socket pads, diodes labeled row and col, and a mounting hole labeled h7" /></a><figcaption>Switch footprints: hot-swap socket pads, the diode for each switch, and a mounting hole.</figcaption></figure>
</div>

### Silkscreen

A keyboard you build yourself should look like yours. The silkscreen carries a dancing figure surrounded by sparkles, the `dance!` name with my handle, and a small credit tucked under the controller: "dance! v1 design by chase hunter", with a second, smaller dancer beside it. The nice!nano and nice!view outlines and battery polarity are printed right on the board, so it's easy to assemble without the files open.

### In 3D

KiCad's 3D viewer makes a good last check before ordering: it shows the board as it will come back from the fab, which makes it easy to catch silkscreen overlapping a pad, a hole in the wrong spot, or text that's too small to print.

<div class="figs figs-natural">
  <figure><a href="/projects/dance/3d-top.webp"><img src="/projects/dance/3d-top-sm.webp" width="820" height="649" loading="lazy" alt="Top-down 3D view of the dance! PCB in black with gold pads" /></a><figcaption>From the top: the left half.</figcaption></figure>
  <figure><a href="/projects/dance/3d-bottom.webp"><img src="/projects/dance/3d-bottom-sm.webp" width="820" height="634" loading="lazy" alt="Bottom 3D view of the dance! PCB showing the RIGHT label and mirrored silkscreen" /></a><figcaption>From the bottom: the right half.</figcaption></figure>
</div>

<figure class="fig-land"><a href="/projects/dance/3d-low-angle.webp"><img src="/projects/dance/3d-low-angle-sm.webp" width="820" height="543" loading="lazy" alt="Low-angle raytraced 3D view across the dance! PCB showing the thumb cluster in the foreground" /></a><figcaption>A low angle across the thumb cluster.</figcaption></figure>

Once it checked out, I exported the Gerbers and drill files for fabrication. The repo still holds the KiCad backups from the final weekend of layout work in November 2023, a small record of how many passes it took to get right.

## A custom ZMK shield

[ZMK](https://zmk.dev) is open-source keyboard firmware built on the Zephyr RTOS, designed for wireless boards. ZMK supports popular keyboards out of the box. A custom board like dance! needs its own **shield**: a definition that tells ZMK how the hardware is wired.

The dance! shield is made of a few pieces:

- **The matrix.** Each half scans a 4x5 grid using diodes in a column-to-row direction. Rows sit on four of the nice!nano's pins, and each half gets its own overlay file listing its five column pins.
- **The matrix transform.** A transform maps the physical switches onto a 10-column logical layout, so the keymap reads like the keyboard looks: three rows of ten keys and six thumb keys.
- **Split roles.** The shield configuration names the keyboard "dance!" and makes the left half the central side. The left half connects to the computer over Bluetooth and relays key presses from the right half.
- **Display.** An I2C display node drives the screens.

Firmware builds in GitHub Actions on every push. The same workflow runs [keymap-drawer](https://github.com/caksoylar/keymap-drawer) to parse the keymap and redraw the layout diagram, so the picture in the repo always matches the firmware.

## The keymap

With only 36 keys, layers and clever key behaviors do the heavy lifting.

- **Layers.** QWERTY by default, with Colemak available. Two thumb keys switch to a number and symbol layer (NUM) and a navigation layer (NAV). Holding both at once opens a function layer (FUN) through a tri-layer rule. A mouse layer handles pointer movement and scrolling.
- **Mod-morphs.** One key does two jobs depending on Shift. Comma becomes semicolon, period becomes colon, question mark becomes exclamation point, and backspace becomes delete. This frees up keys without adding layers.
- **Smart shift.** One tap is a one-shot Shift for the next letter. A double tap turns on Caps Word for typing constants and acronyms.
- **Combos.** Pressing two neighboring keys together triggers a shortcut. I use combos for copy, paste, undo, a screenshot shortcut, back and forward, and the sticky mouse layer. Later I added versions with a thumb key for Windows, so the same muscle memory works on a Mac or a PC.

## The trials

[zmk-config-dancetrials](https://github.com/chase-hunter/zmk-config-dancetrials) is my test bench: over a hundred commits of trying things, breaking things, and fixing them before anything reaches the stable config. Plenty of those commit messages are just "fix?", "test", and "lol fix", which is honestly what firmware work looks like.

### Bringing the shield up (November 2023)

The first trials were about getting the custom shield to build and the keymap to behave: correcting pin assignments, testing the matrix, and iterating on the layout until it felt natural. Combos and the mod-morphs came in during the first few weeks.

### Chasing Bluetooth reliability (December 2023 to August 2024)

Wireless splits have to keep two connections healthy: the left half to the computer, and the right half to the left. To track down dropouts I turned on USB logging, added a reset key, enlarged ZMK's Bluetooth thread stack, raised the transmit power to +8 dBm, and tested passkey pairing.

### Mouse keys (September 2024)

Before pointer support landed in mainline ZMK, I pointed the build at Pete Johanson's in-progress pointer branch to try mouse keys early. I built a mouse layer, then reworked it into a sticky layer I can reach with a combo, and spent a while tuning the movement and scroll acceleration until scrolling felt controlled rather than jumpy.

### Custom screens (March to April 2025)

Next came the nice!view displays. I started with the community nice-view-gem status screen, then moved to my own display shield, [nice-shield-p](https://github.com/chase-hunter/nice-shield-p), with custom artwork on each half's screen. Along the way I tried a few variations of my own status screen.

### Pinning ZMK releases (April 2026)

As ZMK moved quickly, I pinned the build to tagged releases (v0.2, then v0.3) so updates happen on my schedule instead of breaking a build unexpectedly. The latest round brought new combos, including the Windows versions.

## What I've learned

- **Hardware is the easy part to finish.** A PCB is done once it works. Firmware keeps evolving as you learn how you actually type.
- **Keep a test bench.** A separate trials repo meant I could break things freely without ever losing a working keyboard.
- **Wireless is a systems problem.** Bluetooth issues touched power, memory, pairing, and radio settings, much like troubleshooting a flaky network.
- **Fewer keys, better ergonomics.** Thirty-six keys sounds limiting. With layers, mod-morphs, and combos, it ends up faster than a full-size board.
