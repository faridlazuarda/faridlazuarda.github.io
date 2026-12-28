# faridlazuarda.github.io

My personal website: https://faridlazuarda.github.io

The site is the static folder `site/`. There is no build step on GitHub: pushing a change under `site/` to
`master` copies the folder to the `gh-pages` branch, which GitHub Pages serves.

- `site/index.html` is the whole site. Pages are hash routes: `#/research`, `#/life`, `#/blog`, `#/what`.
- `site/shared/content.js` holds the text: bio, news, papers and posts.
- Visitor counts are at https://faridlazuarda.goatcounter.com. The script at the end of `site/index.html` counts each page,
  the CV and the links that leave the site.
- `site/404.html` sends the old al-folio addresses (`/publications/`, `/blog/`) to the matching page.
- The background trains a small neural network on the rover's route in Jezero crater, in a Web Worker.
