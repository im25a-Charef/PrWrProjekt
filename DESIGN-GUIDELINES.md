# Site design guidelines

Build a German-language editorial site that compares India and China through economic history. A possible research question is `Wie hat die Industrialisierung in Indien und China den Energieverbrauch und die CO₂-Emissionen verändert?` Explain the economic changes behind the environmental trends and use the same measures for both countries. Give the opening the scale of the supplied mockup.

## Assignment and submissions

The `Facharbeit Informatik & Wirtschaft` is a three-person project. The assignment requires a **server-based website** on a chosen area of economic history, built to **Module 293** standards, with **at least one tested interactive element**. A CMS may form part of the implementation alongside the team's own development work. Use the class materials for the detailed Module 293 criteria.

| Submission | Deadline | What to email |
| --- | --- | --- |
| Website | Wednesday, 9 December 2026 at 20:00 (KW 50) | A working website URL |
| Documentation | Wednesday, 16 December 2026 at 20:00 (KW 51) | Both Word (`.docx`) and PDF |

The assignment applies a deduction of one grade from the final grade per started day of lateness. The website and documentation are assessed using their respective rubrics, and the result counts toward PrWR.

## Reference direction

- **Bijlee Studios.** The homepage uses a black canvas, oversized gradient display type, warm serif statements, generous spacing and image-led project cards. As the reader scrolls, parts of the introductory statement brighten in place. Borrow the progression from a bold opening to quieter reading and then to a visual grid. [Webflow showcase](https://webflow.com/made-in-webflow/website/bijlee-studios) · [Webflow-hosted site](https://bijlee-studios.webflow.io/)
- **`Untitled.png` in the project folder.** The wireframe defines the homepage sequence and motion. Two inset pictures slide toward the middle. A centred starting-point heading and a wide outlined panel follow. The finance section has five parts in one row. The geography section places a framed note between two traced outlines. Use the earlier dark image reference for the hero's colour and type direction.

## Hero and page structure

- **Hero.** Fill the first viewport with the two montages. Use India on the left and China on the right. Separate the flag and portrait layers of each montage. Move the two sides symmetrically outwards as the flags recede faster than the portraits. Reveal the live title `Indien vs. China` after scrolling begins, then fade the layers to black and introduce the central research question in a warm serif.
- **Homepage.** Begin the story with independence and the early reforms, then introduce the yuan–dollar rate, the export models, ports and the widening GDP-per-capita gap. Connect that economic history to energy and the interactive CO₂ comparison. Use directly cited series, clear units and open layouts with thin rules.
- **Reading order.** Tell the story on one continuous page. Use scroll for progress and reserve links for cited research and data. Keep the CO₂ form on the same page.
- **Chapters.** Lead with a short finding, show one comparison chart or paired visual, then explain the trend and cite the data. Alternate wide charts with paired panels so the page has the rhythm of the reference while keeping the reading order predictable. Use whitespace around each change of topic.

## Visual system

These values are starting points for this project. Tune them against the actual images and content.

| Role | Starting point | Use |
| --- | --- | --- |
| Hero background | `#000000` | Full fade between the intro and the first paragraph |
| Main background | `#050404` | Near black for the scroll story |
| Primary text | `#E2D8CA` | Warm cream for titles and body copy |
| Secondary text | `#B3A9A2` | Captions, units and source metadata |
| Divider | `#373131` | Table borders |
| India accent | `#EAB98C` | Series, statistics and currency symbol |
| China accent | `#E28B97` | Series, statistics and currency symbol |

- **Typography.** Use Geist or the project’s existing sans serif for headings, data and reading text. Start with a fluid H1 around `2.5–6rem`, chapter headings around `1.75–3rem` and body copy around `1–1.125rem` with `1.5–1.65` line height. An occasional Instrument Serif statement can mark a chapter transition. Keep uppercase and italics to short phrases.
- **Layout.** The hero is edge to edge. Set the later sections within centred content widths with space around text and figures. Keep reading columns to about `65ch` where space allows.
- **Color.** Concentrate flag colors in the hero and reserve the lighter accents for series identification. Label India and China directly and reinforce the color difference with solid and dashed lines or distinct markers. Keep the same colors, country order and marker styles throughout. Use a visible, high-contrast treatment for focus rings and interactive borders.

## Charts and editorial balance

- Write the site copy yourselves in clear German for your intended readers. Explain terms such as `Primärenergie` or `Emissionen pro Kopf` on first use. Proofread and check each historical claim against its source. Use headings and short sections to keep the argument easy to follow.
- Use one shared scale and year range when comparing the same measure. Label the unit, time range and basis close to the chart, including whether values are totals, per capita or shares. Use a zero baseline for bar charts and make gaps in coverage visible.
- Put the data source beside each chart and give readers a short text summary of its finding. Provide a readable table when readers need exact values. Make interactive chart details available by keyboard and touch.
- Balance text with relevant photos, timelines, charts or tables. Explain images with captions where needed and credit them near the image or on the `Quellen` page. Use equivalent framing, crop scale and caption treatment across countries. Include relevant external links for further reading.

## Proposed interactive comparison

Give readers a labelled metric selector, for example `CO₂-Emissionen gesamt` and `CO₂-Emissionen pro Kopf`. Selecting a metric updates both countries together, including the chart, units, source and data table or text summary. Keep the introduction and chapter explanations readable alongside the dynamic comparison.

A possible implementation is to serve the site and its comparison data from the project server. Record what the server handles and what the team built. Use the cases below as a starting point for the test report and record the actual browser, device, expected result, observed result and any fixes or retests.

| Test case | Expected result |
| --- | --- |
| Load the published site | The default comparison shows both countries with the correct unit and source. The homepage, navigation and images load. |
| Switch metrics and switch back | Both series, the unit and the accompanying values match the chosen source. Returning to the first metric restores its data. |
| Use a keyboard and a phone or tablet | The control is labelled and usable by keyboard and touch. Focus is visible and the chart and its text fit the screen. |
| Check a gap where the dataset has missing values | The graph and table mark the observations as missing. Zero values are reserved for measured zeroes. |

## Responsive layout and motion

- **Small screens.** Use cropped layers from both montages to keep the flag emblems and faces recognisable in the full-screen opening. Let the finance chart sit below the two country values and the geographic note sit below the two outlines.
- **Motion.** Move the flag layers faster vertically and scale them down more than the portraits. Shift both compositions by the same distance in opposite directions. Reveal the serif question word by word as it enters view, then count up the headline statistics. Keep the short finance glides and SVG line draws. Reduced-motion mode keeps the image layers still, reveals the title at the scroll threshold and shows the final numeric values immediately. [W3C guidance on animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- **Images.** Serve responsive, compressed hero artwork with a mobile crop and load it with the page. Lazy-load imagery below the fold and reserve its space to prevent layout shifts.

## Website rubric checks

The rubric includes an overall impression score and a separate deduction if the homepage fails or loads only partially, for example when its images are missing.

- [ ] Check the published URL and direct chapter links in a fresh browser. The homepage, images, menu, relevant internal and external links, and return-home controls work.
- [ ] At phone, tablet and desktop widths, the heading wraps cleanly, both hero images are recognizable and the chapter links fit. The site loads quickly on a mobile connection.
- [ ] Page titles make the topic clear. Text is original, correct, relevant and proofread. Technical terms are explained and text, data and images have source credits.
- [ ] Typography, colors, borders and alignment are consistent. Each page balances text with visuals and gives its content space.
- [ ] Text passes WCAG 2.2 AA contrast on its actual background, including over hero art. Check `4.5:1` for normal text and `3:1` for large text. [W3C minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [ ] The dynamic comparison works on the published server and has a completed test report. Chapter links and chart controls work by keyboard with visible focus. The story remains readable with reduced motion enabled and in grayscale.
- [ ] Every comparison gives both countries the same metric, units, time frame and visual weight. Readers can identify the finding and its source on a phone.

## Documentation rubric and outline

Use a topic-appropriate cover with the authors, class, date and live URL. Add a table of contents, headers and footers, and page numbers. Use readable type, well-sized and properly placed images, consistent hyphenation, and proofread the style, spelling and technical vocabulary in both exports.

1. **Ziele und Planung.** State the research question, audience and objectives. Specify what the finished site and the interactive feature should do. Include a timeline with milestones and record who was responsible for each part.
2. **Analyse und Design.** Compare the actual solution variants, show interface sketches and explain why the team chose its approach. The supplied `Softwaredokumentation` pages are an adaptable example. Use their suggested UML diagrams where those diagrams explain an important user flow or software component. The sample also suggests a half-page to one-page requirements specification and iterative planning by milestone.
3. **Software und Endprodukt.** Describe the server and the interactive element, show the finished site with screenshots, and include short code examples for important or difficult parts. Explain how the interface, data and server work together.
4. **Testbericht.** Show which cases the team ran, the expected and observed results, and how failures were fixed and retested. Cover the public URL, core navigation, image loading, mobile and tablet layouts, and the interactive element.
5. **Reflexion.** Review the result against the performance goals, explain departures from the plan, and reflect on teamwork. Adapt the sample's individual reflection headings to the three team members.
