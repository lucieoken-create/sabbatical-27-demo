# 🌏 Sabbatical ’27 (demo)

**Six animals, three countries, 12 stops, one very full suitcase.**

A shareable copy of a private group trip guide. Follow each traveler on the departure board, spin the globe, compare the weather and check off a packing list.

[Open the live demo](https://sabbatical-27-demo.vercel.app/)

![The departure board beside a spinning globe, with the temperature line for each stop below](docs/departures.jpg)

Travelers, dates, flights, home cities, stays, restaurants and reservations are made up. The design, seasonal weather averages and packing advice come from the original guide.

## One interesting thing

The globe isn’t a 3D model. It’s a flat NASA map of the Earth that the code wraps into a sphere, pixel by pixel, every time you spin it. For each dot on the globe, [earth.js](earth.js) works out which spot on the map you’d be looking at, then adds the sunlight, clouds and blue glow at the edge.

## Run it

It’s plain HTML, CSS and JavaScript with no build step. From this folder, run `python3 -m http.server 4790`, then open http://127.0.0.1:4790/.

## Hosting

Vercel publishes whatever is on `main`. The settings live in [vercel.json](vercel.json): no build step, and headers that ask search engines not to list the page.

## Change it

| To change | Start here |
| --- | --- |
| Dates, stays, plans and packing lists | [trip.js](trip.js) |
| Flights, restaurants and outfits | [guide.js](guide.js) |
| Departure board, weather chart and country pages | [overview.js](overview.js) |
| The animal travelers and postcards | [art.js](art.js) |
| The globe and the route card | [earth.js](earth.js) and [card.js](card.js) |

Never copy text, photos or git history from the private guide without swapping the details first.

## Credits

Globe imagery from [NASA Earth Observatory, Blue Marble: Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/). Globe icon from [Twemoji](https://github.com/jdecked/twemoji) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), resized with a dark background added. Typeface is [Geist](fonts/OFL.txt). Weather sources are listed in the guide’s notes.
