# Loud Nine

A music review blog for IDS 121.15i, Basic Music Research and Criticism (final group project).

It's a plain static website: no build step and nothing to install.

- `reviews.js`: **all the reviews, their references, the writer names, and the About us text (ABOUT, including a short bio per writer) are in this file.** To add a review, copy a block, paste it and edit it. The instructions are at the top of the file.
- `images/`: put cover art or concert photos here if you want to use your own.
- `index.html`, `styles.css`, `app.js`: the page layout, the look, and the behavior.
- `editor.js`, `editor.css`: the **Edit design** panel. Visitors can try out presets (including the original zine look), colors, fonts, layout, section order and any wording on the page except the reviews. "Copy text for reviews.js" gives you TEXT and ABOUT sections to paste into `reviews.js`, which makes those wording edits permanent for everyone. Their changes are saved only in their own browser. **Copy share link** creates a link that shows the same design to anyone who opens it, which makes it easy for the group to compare looks. To hide the button, set `DESIGN_EDITOR = false` in `reviews.js`.

To preview it locally, double-click `index.html`.

To publish it, put this folder in a GitHub repository and import that repository on vercel.com (Framework preset: "Other"). Every change pushed to GitHub updates the live site automatically.

The Group 2 Wrapped numbers (reviews, artists, genres, words) are worked out automatically from `reviews.js`.
