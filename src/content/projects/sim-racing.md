---
title: "Sim racing"
date: 2022-01-01
until: 2025-12-31
url: /projects/sim-racing/
description: "How Formula 1 led me to sim racing, and how sim racing led me to endurance racing, track days, and technical driving."
---

## From F1 to the sim

<!-- Placeholder: expand in Chase's own words. -->

I've been a big Formula 1 fan for years, and F1 is what pulled me into sim racing. Watching wasn't enough anymore. I wanted to understand what the drivers were actually doing: braking points, trail braking, carrying speed through a corner, and managing a car over a whole stint.

From about 2022 to 2025, sim racing was one of my main hobbies.

<figure class="fig-wide"><a href="/projects/sim-racing/f1-garage.webp"><img src="/projects/sim-racing/f1-garage-sm.webp" width="675" height="900" loading="lazy" alt="Chase standing outside Charles Leclerc's Ferrari garage at a Formula 1 race" /></a><figcaption>Outside Charles Leclerc's Ferrari garage at a Formula 1 race.</figcaption></figure>

## Where it led

Sim racing changed how I look at motorsport. It's what got me into endurance racing, where strategy, consistency, and car management matter as much as raw pace. It's also what pulled me toward track days and technical driving in general: being smooth, precise, and deliberate with every input.

## The sims

- **iRacing** for structured, competitive online racing.
- **Assetto Corsa Competizione** for GT racing.
- **Assetto Corsa**, heavily modded with Content Manager, which is where I spent the most time. Content Manager and the modding community turn the original Assetto Corsa into an endless sandbox of cars, tracks, and visual and physics upgrades.

## Favorite track: the Nordschleife

The Nürburgring Nordschleife is my favorite track by a wide margin. I've driven well over 10,000 real-world miles of it in the sim. At roughly 13 miles a lap, that's a lot of laps, and the Green Hell still finds new ways to surprise you.

## Favorite car: the Porsche 992 Cup

The Porsche 992 GT3 Cup was my favorite car. It's precise, demanding, and honest, and it rewards getting every input right. More on why I love Porsche in [my Porsche post](/interests/porsche/).

## The rig

The rig is built on an aluminum profile cockpit, so every piece can be moved a few millimeters at a time.

- **Cockpit:** an Advanced Sim Racing ASR 3 aluminum profile rig, with an NRG seat on a slider mount.
- **Wheelbase:** a Simagic Alpha Mini direct-drive wheelbase.
- **Wheel:** a Turn Racing R305 rim on a Simagic GT Pro hub.
- **Pedals:** Heusinkveld Sprint load cell pedals.
- **Displays:** three Samsung Odyssey G5 32-inch curved monitors, wrapped around the seat.

<div class="figs">
  <figure><a href="/projects/sim-racing/rig-on.webp"><img src="/projects/sim-racing/rig-on-sm.webp" width="709" height="900" loading="lazy" alt="Sim racing rig with three curved monitors lit up, a wheel, pedals, and a bucket seat" /></a><figcaption>Lit up, mid-session.</figcaption></figure>
  <figure><a href="/projects/sim-racing/rig-off.webp"><img src="/projects/sim-racing/rig-off-sm.webp" width="675" height="900" loading="lazy" alt="The same sim rig in daylight with the monitors off" /></a><figcaption>Lights off: the aluminum frame, NRG seat, and triple monitors.</figcaption></figure>
</div>

## Feeling the road: tactile feedback with SimHub

A direct-drive wheel tells your hands what the front tires are doing. It doesn't tell the rest of your body much. To fill that gap I added a tactile transducer, a speaker that has no cone and shakes whatever it's bolted to.

- **Shaker:** a Dayton Audio bass shaker mounted directly to the back of the seat shell.
- **Amplifier:** a compact Nobsound mini amp mounted to the rig frame, wired to the shaker with banana-plug speaker cable.
- **Software:** [SimHub](https://www.simhubdash.com/) reads live telemetry from the sim, and its ShakeIt module turns that data into an audio signal for the amp.

SimHub ShakeIt can turn telemetry into many different effects. These are the kinds that matter most from the seat:

- **Road rumble:** a constant texture that changes with surface and speed.
- **Road impacts:** a sharp jolt over curbs, bumps, and landings.
- **Gear shifts:** a short kick on every upshift and downshift.
- **Engine:** a vibration that follows RPM, so you can feel the shift point coming.
- **Wheel slip and lock-up:** a signal when the tires start to give up, under braking or on throttle.

Because the effects come from the sim's actual telemetry, they show up at the right moment instead of being canned sounds. Clipping a curb at the Nordschleife feels different from running over a seam in the asphalt.

<!-- Placeholder: confirm which ShakeIt effects were enabled and any tuning notes. -->

<div class="figs">
  <figure><a href="/projects/sim-racing/bass-shaker.webp"><img src="/projects/sim-racing/bass-shaker-sm.webp" width="675" height="900" loading="lazy" alt="Dayton Audio bass shaker bolted to the back of the bucket seat, wired with banana plugs" /></a><figcaption>The Dayton Audio bass shaker on the back of the seat.</figcaption></figure>
  <figure><a href="/projects/sim-racing/amp.webp"><img src="/projects/sim-racing/amp-sm.webp" width="675" height="900" loading="lazy" alt="Nobsound mini amplifier mounted to the aluminum rig frame below the seat" /></a><figcaption>The Nobsound mini amp powering it, mounted to the frame.</figcaption></figure>
</div>

## Getting the position and field of view right

A rig only feels real if your body and the screens agree with each other. I set the seat position against the ergonomic guidelines real drivers use:

- The backrest is as upright as possible.
- With arms stretched out, my wrists rest on top of the wheel.
- My legs aren't at full stretch with the pedals pressed to the floor.

The monitors then go as close to the wheel as possible, and the in-game field of view is calculated from the real distance between my eyes and the screens. Getting the field of view right means corners and braking zones look the size they really are, which makes judging speed and turn-in much easier.

<div class="figs">
  <figure><a href="/projects/sim-racing/ergonomics.webp"><img src="/projects/sim-racing/ergonomics-sm.webp" width="675" height="900" loading="lazy" alt="Chase seated in the rig with a driving position diagram overlaid to compare against ideal ergonomics" /></a><figcaption>My seat position laid over an ideal driving position diagram.</figcaption></figure>
  <figure><a href="/projects/sim-racing/fov-cockpit.webp"><img src="/projects/sim-racing/fov-cockpit-sm.webp" width="900" height="675" loading="lazy" alt="Driver's view across three monitors in a Ginetta on the Nordschleife" /></a><figcaption>From the seat: a correct field of view across all three screens, on the Nordschleife.</figcaption></figure>
</div>

## A custom button box with a Stream Deck

Race cars have a lot of controls, and a wheel only has so many buttons. I turned an Elgato Stream Deck into a custom dashboard, mounted beside the seat:

- **First page:** ignition, starter, pit limiter, headlights, and wipers. It also has plus and minus buttons for engine map, brake bias, traction control, and ABS.
- **Second page:** car-specific controls such as hybrid MGU recovery, delivery, and battery modes, engine braking level, and a custom dash view.

Each key has its own icon, so I can find the right control at a glance without looking away from the track for long.

<figure class="fig-wide"><video src="/projects/sim-racing/stream-deck.mp4" poster="/projects/sim-racing/stream-deck-poster.webp" width="720" height="1280" controls muted loop playsinline preload="none" aria-label="Stream Deck button box switching between pages of car controls"></video><figcaption>The Stream Deck dash, paging between controls.</figcaption></figure>

## Series and events

<!-- Placeholder: leagues, endurance events, results, favorite moments. -->

More to come.

## What carried over to the real car

<!-- Placeholder: how sim time shaped driving the Civic Type R, track days. -->

More to come.
