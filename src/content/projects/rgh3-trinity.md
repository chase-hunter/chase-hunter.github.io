---
title: "RGH3 on Xbox 360 Trinity consoles"
date: 2026-03-01
url: /projects/rgh3-trinity/
description: "Chipless Reset Glitch Hack on Xbox 360 S (Trinity) boards: a Pi Pico as the NAND flasher, two wires, XeLL, Aurora, and a blue ring of light to finish."
---

## Overview

The Reset Glitch Hack (RGH) is the long-running method for running unsigned code on an Xbox 360. Older versions needed an external glitch chip to time a reset pulse against the CPU. RGH3 does away with the chip entirely: the console's own SMC, the small system management controller in the southbridge, is reprogrammed to do the glitching itself.

I've done RGH3 on a few Xbox 360 S consoles with Trinity motherboards. Some were for me, and some were cleaned up and passed on to new owners. This is the process I follow and what I've learned along the way.

## Why Trinity

Trinity is the first Xbox 360 S revision, and it's one of the friendliest boards for RGH3. Boots are quick and consistent once the wiring is right, and there's no chip to source, program, or tune. Corona boards (the later S and E consoles) can be done too, but they add more variables. Jasper and Falcon phats are a different install altogether.

Every console starts with identifying the motherboard revision, because the wiring points and the NAND image both depend on it. Outside clues like manufacture date, power supply wattage, and model narrow it down. Opening the console and looking at the board confirms it.

## The kit

- **Raspberry Pi Pico** running PicoFlasher firmware, used as the NAND reader and writer. It's a few dollars and does the job of a dedicated flasher.
- **J-Runner with Extras** to read and write the NAND, build images, and handle the CPU key.
- A fine-tip soldering iron, thin wire, a 3K resistor, Kapton tape, flux, and plenty of isopropyl alcohol.

## Reading the NAND with a Pi Pico

The Pico connects to the NAND points next to the southbridge with temporary jumper wires. From there J-Runner reads the console's flash, and I read it several times and compare the dumps until they match. A clean, verified backup is the safety net for everything after this.

<div class="figs">
  <figure><a href="/projects/rgh3/pico-wiring.webp"><img src="/projects/rgh3/pico-wiring-sm.webp" width="675" height="900" loading="lazy" alt="Jumper wires soldered to the NAND points beside the Xbox 360 southbridge" /></a><figcaption>Temporary leads on the NAND points beside the southbridge.</figcaption></figure>
  <figure><a href="/projects/rgh3/pico-flasher.webp"><img src="/projects/rgh3/pico-flasher-sm.webp" width="675" height="900" loading="lazy" alt="Raspberry Pi Pico connected to the console board by colored jumper wires" /></a><figcaption>The Pi Pico doing the work of a NAND flasher.</figcaption></figure>
</div>

Before going further I make sure the board still boots to the stock dashboard with everything attached. It's a quick way to catch a bad joint early. On the bench I sometimes use a capture card as the display, so I don't have to move a monitor.

<div class="figs">
  <figure><a href="/projects/rgh3/bench-stock-boot.webp"><img src="/projects/rgh3/bench-stock-boot-sm.webp" width="675" height="900" loading="lazy" alt="Open Xbox 360 S board on a desk, booted to the stock dashboard on a monitor" /></a><figcaption>Still booting stock with the Pico attached.</figcaption></figure>
  <figure><a href="/projects/rgh3/bench-capture.webp"><img src="/projects/rgh3/bench-capture-sm.webp" width="506" height="900" loading="lazy" alt="Xbox 360 S motherboard out of its case with jumper wires and a capture card nearby" /></a><figcaption>Out of the case and on the bench, with a capture card as the display.</figcaption></figure>
</div>

## Two wires

After writing the RGH3 timing image to the NAND, the actual hardware mod on Trinity is just two wires:

- CPU PLL_BYPASS to the SMC's DBG_LED point, with a 3K resistor in line.
- CPU POST to the SMC's GPU_RST_DONE point.

I route them along the underside of the board, keep them short and away from the inductor coils, sleeve the resistor in heat shrink, and hold everything down with Kapton tape.

<figure class="fig-wide"><a href="/projects/rgh3/rgh3-wires.webp"><img src="/projects/rgh3/rgh3-wires-sm.webp" width="675" height="900" loading="lazy" alt="Underside of an Xbox 360 Trinity board with a thin wire routed and held down with Kapton tape" /></a><figcaption>The RGH3 wiring on the underside, with the resistor sleeved in heat shrink and the wire held down with Kapton tape.</figcaption></figure>

## First glitch: XeLL

With the wiring done, the console glitches on boot and lands in XeLL Reloaded instead of the dashboard. That's the moment you know it worked. XeLL reports the CPU key, which is unique to each console and needed to build the final image.

<figure class="fig-wide"><a href="/projects/rgh3/xell-reloaded.webp"><img src="/projects/rgh3/xell-reloaded-sm.webp" width="675" height="900" loading="lazy" alt="XeLL Reloaded boot screen on a monitor behind an Xbox 360 S" /></a><figcaption>XeLL Reloaded on first boot.</figcaption></figure>

## Final image, Aurora, and games

With the CPU key and the original dump, J-Runner builds a Glitch2 image with RGH3 selected, which gets flashed to the NAND. After that the console boots normally into a patched dashboard, with DashLaunch handling launch options and plugins.

For the front end I use **Aurora**, which replaces the stock game library with a much nicer browser, cover art, and file management. I convert my game discs to Games on Demand format so they install to the internal drive and launch straight from Aurora, with no disc needed.

<figure class="fig-wide"><a href="/projects/rgh3/aurora.webp"><img src="/projects/rgh3/aurora-sm.webp" width="675" height="900" loading="lazy" alt="Aurora dashboard showing a game library behind an Xbox 360 S" /></a><figcaption>Aurora with a converted game library and DashLaunch.</figcaption></figure>

## Ring of light mod

The finishing touch is a ring of light mod, swapping the stock green power ring for blue. It's purely cosmetic, but it makes the modded consoles easy to spot and looks great on a desk.

<div class="figs">
  <figure><a href="/projects/rgh3/ring-of-light.webp"><img src="/projects/rgh3/ring-of-light-sm.webp" width="675" height="900" loading="lazy" alt="Xbox 360 S lying flat with a blue power ring" /></a><figcaption>Blue ring of light on a finished console.</figcaption></figure>
  <figure><a href="/projects/rgh3/finished-pair.webp"><img src="/projects/rgh3/finished-pair-sm.webp" width="675" height="900" loading="lazy" alt="Two Xbox 360 S consoles standing side by side, one with a blue power ring" /></a><figcaption>Two finished consoles from the same batch.</figcaption></figure>
</div>

## Troubleshooting lessons

- **Wire routing matters.** Long or noisy runs cause inconsistent boots. Keeping wires short and away from inductor coils makes a real difference.
- **Resistor value matters.** Higher values can technically work, but they're less reliable on Trinity.
- **Clean as you go.** Flux residue causes strange, intermittent behavior that looks like a timing problem.
- **Verify everything twice.** Matching NAND dumps and a few cold boots before reassembly save a lot of reopening later.

## After the hack

Once a console boots unsigned code, it becomes a great platform for tinkering. I've used mine for homebrew, for learning how the console's memory and debugging tools work, and for writing small C# utilities that talk to a running console over the network.
