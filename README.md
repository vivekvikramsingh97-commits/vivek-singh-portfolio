# Vivek Singh, portfolio

One page, no framework. It opens on a pencil-drawn film roll that unrolls as you scroll, and every project has its own page.

## Look at it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Change it

| File | What it holds |
|---|---|
| `src/projects.js` | Projects, About, Work with me, client quotes |
| `src/design.js` | Each project's colour, headline and notes |
| `src/pages.js` | Page layouts, loader, links between pages |
| `src/sound.js` | Film, pencil and shutter sounds |
| `src/site.css` | All styling |
| `src/opening.html` | The original film roll drawing |
| `src/build.py` | Puts it together into `index.html` |

After a change, rebuild (needs Python 3 and Node):

```bash
python3 src/build.py
```

Pictures live in `img/`, and the film roll's in `roll/` and `bw/`. New pictures also need a size in `src/sizes.json`.
