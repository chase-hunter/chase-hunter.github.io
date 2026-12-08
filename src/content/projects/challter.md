---
title: "challter.com: a free tool hub that runs in your browser"
date: 2026-12-08
updated: 2026-12-08
ongoing: true
url: /projects/challter/
description: "A minimal, terminal-flavored hub of 36 free tools where everything runs on your device and nothing is uploaded. One HTML file, no framework, no build step."
---

## Overview

[challter.com](https://challter.com) is a small hub of free utilities: a word counter, JSON formatter, QR code maker, color and CSS generators, image tools, calculators and more. Every tool runs entirely in the browser. Nothing is uploaded, and nothing needs an account.

I wanted something useful to a wide audience, from students to professionals to anyone with a file or a number to deal with, and I wanted it to stay very minimal, in an ASCII and terminal style that sits comfortably next to my main site, [chasemhunter.com](https://chasemhunter.com). The hub always links back there, because that is where my portfolio and everything about my work lives. This site is just the toolbox.

<!-- Placeholder: add Chase's own reason for building it, in his words. -->

<figure class="fig-wide"><a href="/projects/challter/tree.webp"><img src="/projects/challter/tree-sm.webp" width="640" height="1532" loading="lazy" alt="The challter.com home page in dark mode, showing 36 tools grouped into writing, dev, design, security, media, files and everyday folders, with a next folder of upcoming tools" /></a><figcaption>The whole hub at a glance: 36 tools in seven folders, plus four on the way.</figcaption></figure>

## The name

"challter" is my full name folded together. The **cha** comes from Chase, the **all** from Marshall, and the **ter** from Hunter, with the shared letters doing double duty so the three names overlap into one word.

The home page tells that story with a short ASCII animation instead of explaining it. The three names appear on separate lines with the borrowed letters highlighted, the highlighted pieces are pulled out as `cha`, `all` and `ter`, they join into `challter`, and then `.com` types itself out behind a blinking cursor. There is a `[replay]` link in the header if you miss it, and with reduced motion enabled you get the finished name without the animation.

<figure class="fig-wide"><a href="/projects/challter/name-build.webp"><img src="/projects/challter/name-build-sm.webp" width="900" height="186" loading="lazy" alt="Three frames of the name animation: chase, marshall and hunter with letters highlighted, then cha, all and ter pulled out, then challter.com with a blinking cursor" /></a><figcaption>Three beats of the name animation: the full names, the borrowed pieces, the finished word.</figcaption></figure>

## Design

The look is deliberately minimal and a little bit terminal. Everything is set in JetBrains Mono, the colors are a near black with one blue accent, and the tool list is drawn like the output of `ls`, with tree branches and folders. The prompt above the list is a real filter: type in the box and the tree narrows as you go. It searches tool names, descriptions and a hidden set of keywords, so typing "sha" or "exif" or "uppercase" finds the right tool even when the name is different.

- **Folders instead of cards.** Seven folders: writing, dev, design, security, media, files and everyday. Browsing feels like walking a filesystem, and the count at the bottom updates as you filter.
- **A `next/` folder.** Tools I haven't built yet sit in the list greyed out and marked `[soon]`, so the roadmap is visible without pretending they work.
- **Dark and light.** It follows your system setting by default, and there is a `[theme]` toggle in the header to override it.
- **One shared look inside every tool.** Each tool page uses the same small set of parts: a labelled input, a row of buttons, a result block with a copy button, and a quiet one line note. That consistency keeps 36 tools feeling like one product.

<figure class="fig-wide"><a href="/projects/challter/theme-pair.webp"><img src="/projects/challter/theme-pair-sm.webp" width="900" height="292" loading="lazy" alt="The contrast checker tool shown in dark mode on the left and light mode on the right" /></a><figcaption>The same page in dark and light.</figcaption></figure>

## The tools

Thirty six tools across seven folders. Each tool does one job and shows its result as you type.

- **writing/** word counter, case converter, line tools, text cleaner, text extractor, text diff, markdown preview
- **dev/** JSON formatter, CSV and JSON converter, encode and decode, JWT decoder, regex tester, timestamp converter, UUID generator
- **design/** color converter, contrast checker, palette generator, gradient generator, shadow generator, border radius, type scale
- **security/** hash generator, password generator, random generator, text redactor
- **media/** QR code, image converter, image crop and rotate, image metadata
- **files/** file inspector
- **everyday/** unit converter, percentage calculator, tip splitter, compound interest, business calculators, aspect ratio

A few highlights:

**json-formatter.** Paste anything, and it formats, minifies, or sorts the keys, with a choice of indentation. If the JSON is invalid it says so instead of failing quietly, and the valid or invalid status is shown above the output.

<figure class="fig-wide"><a href="/projects/challter/json-formatter.webp"><img src="/projects/challter/json-formatter-sm.webp" width="760" height="800" loading="lazy" alt="The JSON formatter tool with a minified JSON object pasted in, format, minify and sort keys buttons, and a formatted result below marked valid json" /></a><figcaption>json-formatter: minified in, readable out, with a validity check.</figcaption></figure>

**contrast-checker.** Enter a text color and a background color and it shows the WCAG contrast ratio and whether it passes for normal text, large text, and icons at both the AA and AAA levels, with a live preview under the numbers. The default pair is white on blue and reads 6.02 to 1, which passes AA but not AAA for normal text.

<figure class="fig-wide"><a href="/projects/challter/contrast-checker.webp"><img src="/projects/challter/contrast-checker-sm.webp" width="760" height="800" loading="lazy" alt="The contrast checker with white text on a blue background showing a ratio of 6.02 to 1 and pass or fail results for AA and AAA" /></a><figcaption>contrast-checker: one ratio, five verdicts.</figcaption></figure>

**text-redactor.** Hides emails, phone numbers, card numbers, social security numbers, IP addresses and web links in a block of text, plus any extra words you list, using black bars or another replacement. It tells you how many items it hid and reminds you to read the result before sharing it, because a pattern matcher is a safety net and not a guarantee.

<figure class="fig-wide"><a href="/projects/challter/text-redactor.webp"><img src="/projects/challter/text-redactor-sm.webp" width="760" height="750" loading="lazy" alt="The text redactor with sample text containing an email, phone number, card, social security number, server address and a link, and the redacted result with black bars" /></a><figcaption>text-redactor: seven items hidden in one pass.</figcaption></figure>

<div class="figs">
  <figure><a href="/projects/challter/qr-code.webp"><img src="/projects/challter/qr-code-sm.webp" width="760" height="740" loading="lazy" alt="The QR code tool showing a QR code generated for https://challter.com with save png, save svg and copy svg buttons" /></a><figcaption>qr-code: PNG or SVG, with an error correction level you can raise.</figcaption></figure>
  <figure><a href="/projects/challter/shadow-generator.webp"><img src="/projects/challter/shadow-generator-sm.webp" width="760" height="740" loading="lazy" alt="The shadow generator with a live preview card and sliders for offset, blur, spread, opacity and layers, and the resulting CSS box-shadow" /></a><figcaption>shadow-generator: layered shadows that look soft, and the CSS to copy.</figcaption></figure>
</div>

## How it's built

The whole site is a single static `index.html` of roughly 2,000 lines and about 114 KB. There is no framework, no bundler and no build step. Plain JavaScript, plain CSS, and a tiny helper layer for building elements.

- **Routing is the URL hash.** `challter.com/#json-formatter` opens that tool directly, so every tool is linkable and the back button works. A small router tears down the previous tool's listeners and mounts the next one.
- **A registry drives everything.** Each tool is one entry with an id, a folder, a description, search keywords and a function that builds its interface. The tree, the filter, the count and the routes are all generated from that list, so adding a tool means writing one function and one line.
- **The browser does the work.** Hashing and secure random values use the Web Crypto API. Images are decoded and re-encoded with the canvas and `createImageBitmap`, which is also why resizing or converting an image drops its metadata. Files are read locally with `File.arrayBuffer`.
- **Randomness done properly.** The password, passphrase, key and number generators draw from `crypto.getRandomValues` and use rejection sampling so there is no modulo bias.
- **Reading just enough of a file.** The file inspector looks at only the first few kilobytes of a file to match its signature, which finds out what a file really is regardless of its extension, and it can hash the whole thing in place.
- **Almost no dependencies.** The only third party code is a small QR library, and the only other external request is the font. Everything else is written by hand.

## Hosting

The repository is [chase-hunter/challter.com](https://github.com/chase-hunter/challter.com). The `public` folder is served as static assets through Cloudflare, which also manages the domain, and the site deploys from GitHub. There is no server and no VPS to look after, which is the point: a folder of static files has very little that can break.

## On a phone

The layout adapts to small screens. On narrow screens the tool list stacks each description under its name, grids collapse to a single column, and inputs go full width.

<figure class="fig-wide"><a href="/projects/challter/mobile-pair.webp"><img src="/projects/challter/mobile-pair-sm.webp" width="760" height="760" loading="lazy" alt="The challter.com home page and the contrast checker on a phone screen" /></a><figcaption>The home page and a tool on a phone.</figcaption></figure>

## What's next

- **pdf-tools:** merge, split and rotate PDFs
- **video-to-gif:** trim and convert video
- **ocr:** pull text out of images
- **background-remover:** cut out image backgrounds

These are the heavier ones. Keeping the "nothing is uploaded" promise means running the PDF handling, video encoding and image models on your own device, so they take more work than the tools above.

<!-- Placeholder: add launch date, any traffic or usage notes, favicon story, and which tools Chase uses most. -->
