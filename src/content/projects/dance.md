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
