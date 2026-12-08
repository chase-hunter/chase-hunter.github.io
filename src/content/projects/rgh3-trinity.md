---
title: "RGH3 on Xbox 360 Trinity consoles"
date: 2026-12-07
url: /projects/rgh3-trinity/
description: "Chipless Reset Glitch Hack on Xbox 360 S (Trinity) boards: identifying the board, two wires, a NAND image, and a lot of patience."
---

## Overview

The Reset Glitch Hack (RGH) is the long-running method for running unsigned code on an Xbox 360. Older versions needed an external glitch chip to time a reset pulse against the CPU. RGH3 does away with the chip entirely: the console's own SMC, the small system management controller in the southbridge, is reprogrammed to do the glitching itself.

I've done RGH3 on a handful of Xbox 360 S consoles with Trinity motherboards. Some were for me, and some were cleaned up and passed on to new owners. This is the process I follow and what I've learned along the way.

## Why Trinity

Trinity is the first Xbox 360 S revision, and it's one of the friendliest boards for RGH3. Boots are quick and consistent once the wiring is right, and there's no chip to source, program, or tune. Corona boards (the later S and E consoles) can be done too, but they add more variables. Jasper and Falcon phats are a different install altogether.

## Step one: know the board

Every console starts with identifying the motherboard revision, because the wiring points and the NAND image both depend on it. Outside clues like manufacture date, power supply wattage, and model narrow it down. Opening the console and looking at the board confirms it. Guessing wrong wastes a NAND write at best.

## The install

The flow looks like this:

1. **Dump the NAND.** Read the console's flash several times and compare the dumps until they match. A clean, verified backup is the safety net for everything after this.
2. **Write the RGH3 image.** Build the timing image for the board with J-Runner and write it back to the NAND.
3. **Run two wires.** On Trinity, RGH3 needs only two:
   - CPU PLL_BYPASS to the SMC's DBG_LED point, with a resistor in line (3K is the commonly recommended value).
   - CPU POST to the SMC's GPU_RST_DONE point.
4. **Boot to XeLL.** If the wiring is good, the console glitches and lands in XeLL, usually within a few attempts and well under a minute.
5. **Grab the CPU key.** XeLL reports it. It's unique to each console and is needed to build the final image.
6. **Build and flash the final image.** With the CPU key and the original dump, J-Runner builds a Glitch2 image with RGH3 selected, which gets flashed to the NAND.
7. **Clean up and reassemble.** Clean flux off with isopropyl alcohol, check the board, and test boots several times before closing it up.

## Troubleshooting lessons

- **Wire routing matters.** Long or noisy runs cause inconsistent boots. Keeping wires short and away from inductor coils makes a real difference.
- **Resistor value matters.** Higher values can technically work, but they're less reliable on Trinity.
- **Clean as you go.** Flux residue causes strange, intermittent behavior that looks like a timing problem.
- **Verify everything twice.** Matching NAND dumps and a few cold boots before reassembly save a lot of reopening later.

## After the hack

Once a console boots unsigned code, it becomes a great platform for tinkering. I've used mine for homebrew, for learning how the console's memory and debugging tools work, and for writing small C# utilities that talk to a running console over the network.
