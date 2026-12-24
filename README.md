
# About the file structure

URL paths use the **folder names** within `/_content`. The filenames do not matter. For instance, `/_content/about/_article.md` will display the article at `/about`.

**Do not have multiple `.md` files in folders.** The article name does not matter, but name them all `_article.md` for clarity.

Articles without post dates will be excluded from the main page blog list. This is useful for informational pages.

# Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

# License

Code is under GPL-3.0. The exception is anything under `/src/_content`. This is under [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).

# Credits

lilies by yogi rista from <a href="https://thenounproject.com/browse/icons/term/lilies/" target="_blank" title="lilies Icons">Noun Project</a> (CC BY 3.0). This is embedded in `shark.svg`

Logo font modified from [Death of Typography](https://deathoftypography.com) under the SIL OPEN FONT LICENSE.

Nocturne font is from [warszawskie-kroje](https://github.com/warszawskie-kroje/nocturne) under the SIL OPEN FONT LICENSE.

Sand texture from [Transparent Textures](https://transparenttextures.com/).

Font awesome icons are provided under [their license](https://fontawesome.com/license/free).

Lightbox code (especially styling) partially lifted from [astro-pandabox](https://github.com/SaintSin/astro-pandabox).