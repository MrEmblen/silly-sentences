# Silly Sentence Maker

A classroom website where students press a button to build a silly sentence:
**The [adjective] [noun] [verb] [adverb] [prepositional phrase].**

- Each part is picked independently.
- Colour coded: adjective (orange), noun (red), verb (green), adverb (light green), where? (blue).
- Lock buttons let students keep a word and re-roll the rest.
- A Christmas switch adds Christmas and summer-holiday words.

## Put it online with GitHub Pages

1. Sign in at github.com and click **New repository**. Name it `silly-sentences`, set it to **Public**, and click **Create repository**.
2. Click **uploading an existing file**, drag in `index.html`, `style.css`, `script.js` and `README.md`, then click **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then click **Save**.
4. Wait a minute or two. Your site will appear at `https://YOUR-USERNAME.github.io/silly-sentences/`.

## Change the words

Open `script.js` on GitHub and click the pencil icon. Edit the `WORDS` lists (everyday words) and the `XMAS` lists (Christmas words), then click **Commit changes**. The site updates in a minute or two.

Rules for the lists:
- Keep each word or phrase in quotes and separated by commas.
- Verbs must end in -s (for example "sits") so they fit after the noun.
- Prepositional phrases should be complete (for example "under the bed").
- Use a plain apostrophe in words like Santa's.
