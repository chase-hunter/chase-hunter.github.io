---
title: "keep at it: a minimalist iPhone grind game"
date: 2026-12-11
updated: 2026-12-12
ongoing: true
url: /projects/keep-at-it/
description: "An early-stage iPhone game about walking a stick figure around a small world, gathering, crafting and slowly getting better at things. SwiftUI and SpriteKit."
---

> **Early days.** keep at it is a work in progress. Everything below describes the game as it stands right now, and the numbers, art and systems are all still being tuned.

## Overview

keep at it is a small, calm grind game for iPhone. You walk a stick figure around a hand-drawn world, chop trees, mine ore and catch fish, turn what you gather into bars and cooked food, sell your haul at the market in town, and put the coins back into better tools and a bigger bag. Then you do it again, a little faster.

The style is deliberately minimal: thin ink lines on paper, soft muted color, lowercase text everywhere, and no clutter on screen. It is built with SwiftUI for the menus and SpriteKit for the world, and it needs iOS 17.

<figure class="fig-phone"><a href="/projects/keep-at-it/chopping.webp"><img src="/projects/keep-at-it/chopping-sm.webp" width="540" height="1173" loading="lazy" alt="The stick figure chopping a birch near town, with the timing rings around the tree and +1 birch floating up" /></a><figcaption>Chopping a birch on the edge of town. Tap again as the outer ring lands on the inner one.</figcaption></figure>

## The core loop

The whole game turns on one loop:

1. **Gather.** Tap a tree, rock or fishing spot and the figure walks over and starts working. Each action takes a few seconds and drops an item into your bag.
2. **Process.** Smelt ore and logs into bars at the furnace, or cook raw fish at the fire. Processed goods are worth much more than raw ones.
3. **Sell.** When the bag fills up, walk it to the market in town and sell.
4. **Upgrade.** Spend coins on better tools and a bigger bag, or forge tools yourself from the bars you made.

The skills feed each other on purpose. Woodcutting provides the fuel and tool handles that smithing needs, mining provides the ore, fishing provides the raw fish, and cooking turns that fish into food that speeds up everything else.

## Five skills

| skill | what you do | what it's for |
| --- | --- | --- |
| woodcutting | chop trees, from pine up to elder | fuel for smelting, handles for tools |
| mining | mine copper and tin up to starmetal, plus amethyst | ore for bars, gems to sell |
| fishing | fish from minnow up to swordfish, from the shore or the deck at the end of the pier | raw fish to cook or sell |
| smithing | smelt ore plus a log into bars at the furnace, forge tools at the anvil | bars sell well and become tools |
| cooking | cook raw fish at the fire | food that makes you work faster, and sells for far more |

Every skill levels from 1 to 99 on its own xp curve, and new levels unlock new trees, rocks, fish and recipes. There are 8 trees, 8 ores and gems, 9 fish, 7 bars and 9 cooked dishes in the game right now.

<figure class="fig-phone"><a href="/projects/keep-at-it/skills.webp"><img src="/projects/keep-at-it/skills-sm.webp" width="540" height="1173" loading="lazy" alt="The skills tab listing woodcutting, mining, smithing, fishing and cooking with their levels, current tools and next unlocks" /></a><figcaption>The skills tab: each skill's level, xp to the next one, the tool in use and what unlocks next.</figcaption></figure>

## Timing hits

Gathering would be passive if left alone, so every action has a beat. While you work, a ring closes in on the thing you're hitting. Tap again as the outer ring lands on the inner one:

- **perfect** pushes the current action 40% of the way to done, builds a combo, and has an 18% chance (plus 2% per combo, up to 10) to shake loose a bonus item
- **good** pushes it 20% of the way
- **early or late** still counts for a little, but resets the combo

The beat speeds up and slows down with how long the action takes, so faster tools mean a quicker rhythm. Perfect hits get a burst of the ring, a rising pitch as the combo climbs, a floating "perfect ×3" and a small jolt. If you'd rather just watch, the rings can be hidden in settings and taps still count.

## Tools, bags and the upgrade path

Each gathering skill has its own tool track with six tiers: a starter tool (stone axe and pickaxe, twig rod, clay pan) and then copper, iron, silver, gold and cobalt. Each tier makes that skill faster, from 1.0× at the start up to 3.8×, and unlocks tougher trees, rocks and fish.

There are two ways to get the next tier:

- **Buy it** at the shop with coins, once you reach the level it needs.
- **Forge it** at the anvil from bars of that metal plus logs for the handle. That costs no coins and earns smithing xp, but needs the smithing level as well.

The bag works the same way. It starts at 30 items and grows through six sizes up to 1,000. Tools sit in their own slots at the top of the bag so they never use up space, and everything you gather fills the slots below.

You start with nothing. You can't chop or mine with bare hands, so the first stop is the shop in town, which hands over a free starter kit.

<figure class="fig-phone"><a href="/projects/keep-at-it/bag.webp"><img src="/projects/keep-at-it/bag-sm.webp" width="540" height="1173" loading="lazy" alt="The bag tab with five tool slots on top and gathered logs, ore, a bronze bar and fish in the item slots below" /></a><figcaption>The bag: tools in their own slots on top, everything gathered below.</figcaption></figure>

## The market

Prices aren't fixed. Every item drifts on its own slow wave, roughly 25% either side of its base price over four to twelve minutes, and the market shows whether each price is rising or falling. Selling also floods the market: every unit you sell nudges that item's price down a little, and it recovers by half every two and a half minutes.

So there's a light strategy layer. Sell a full bag of one thing at once and the last few go cheap. Spread your sales out, or hold something until its price climbs back, and you earn more.

<figure class="fig-phone"><a href="/projects/keep-at-it/market.webp"><img src="/projects/keep-at-it/market-sm.webp" width="540" height="1173" loading="lazy" alt="The market sheet listing items with prices per unit, rising or falling arrows, and sell buttons" /></a><figcaption>The market, with each price drifting up or down.</figcaption></figure>

## Food and burning

Cooked fish is worth roughly two to three times the raw fish, but cooking can burn. The burn chance starts at 40% on a recipe you've just unlocked and drops as your cooking level rises above it and as your pan improves, down to a floor of 2%.

Eating cooked fish makes all work 20% faster for a while. Better fish last longer, and eating several stacks the time up to a 10 minute cap. Run out of one fish and the fire automatically moves on to the best one you can still cook.

## Idle progress

Leave the app mid-task and it keeps working for up to an hour. When you come back, a short summary shows how long you were away and exactly what you gained: items, xp, and why it stopped if the bag filled up or you ran out of materials.

## The world

The map is a meadow around a large lake with coves and points, a wooden pier out to a deck for deep-water fish, a forest, a quarry, and a small town with the shop and the market. Further out there are smaller ponds with their own fish, caves ringed by rarer ore, and five small camps, each with a trader, a fire and a furnace, so you can sell, cook and smelt without walking all the way back to town. Dirt paths wander between them. Tapping somewhere walks the figure there, routing around the water instead of through it.

It's meant to feel lived in: cloud shadows drift across the grass, birds fly over, rabbits hop about, ducks paddle on the lake, and fireflies come out at night. There's ambient birdsong and water lapping at the shore, soft footsteps with little puffs of dust, and a mini map pinned to the corner.

You can pinch or use buttons to zoom from a close-up all the way out to the whole map at once.

<div class="figs figs-natural">
  <figure><a href="/projects/keep-at-it/map-light.webp"><img src="/projects/keep-at-it/map-light-sm.webp" width="900" height="808" loading="lazy" alt="The whole map zoomed out in light mode: the lake and pier in the middle, forest to the west, quarry to the east, town at the bottom, with ponds, caves and camps around the edges" /></a><figcaption>The whole map, zoomed all the way out.</figcaption></figure>
  <figure><a href="/projects/keep-at-it/map-dark.webp"><img src="/projects/keep-at-it/map-dark-sm.webp" width="900" height="808" loading="lazy" alt="The same zoomed-out map in dark mode, redrawn as a night meadow" /></a><figcaption>The same map in dark mode.</figcaption></figure>
</div>

## Light and dark

Every color in the world is a shade from paper to ink with an optional soft tint, so the whole map can be redrawn for light or dark mode. Dark mode isn't a plain inversion: colored things keep their hue and turn into a night meadow, warm lights stay bright, and plain ink lines flip to light so they still read. It follows the system setting, or you can pick one.

## Getting started

A short first-run tutorial walks through the basics in seven steps: the five skills, collecting the free starter tools at the shop, how the tool slots work, the first swing, the first sale, and the upgrade path. It can be skipped and replayed from settings.

## Settings

The settings screen covers the things that change how the game feels:

- **audio:** sound effects and ambience
- **feel:** haptics, screen shake and reduce motion
- **display:** light, dark or system appearance, the mini map, names on trees, rocks and fish, floating text, and camera look-ahead
- **gameplay:** timing rings, a confirm step before sell all, and keeping the screen awake

## How it's built

- **SwiftUI** for the tabs (map, skills, bag), the shop and market sheets, the tutorial and settings.
- **SpriteKit** for the world: the figure, the lake and pier, the paths, the ambient life, the timing rings and the floating text.
- **One tuning file.** Every item, tool tier, price, xp value and timing window lives in a single catalog, so balancing is a matter of editing numbers.
- **A simple save.** Progress is saved every few seconds and on the way out, and older saves are upgraded in place as new systems arrive.
- **Sound made in code.** Every sound effect is synthesized at launch, with no audio files, and paired with haptics for hits, coins, level ups and forging.

## Where it's at

The first version came together over two days in December 2026: the core loop, then a bigger and livelier world, a smoothly turning figure and a real settings menu, then zoom, then the slot-based bag, the free starter kit and the tutorial. It's playable from the first tap through the whole upgrade path, but it's early, and the balance, art and content will keep changing.

<!-- Placeholder: what's next for the game, in Chase's words, and whether it's headed for TestFlight or the App Store. -->
