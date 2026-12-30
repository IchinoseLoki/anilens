# AniLens

**[Run online →](https://ichinoseloki.github.io/anilens/)** &nbsp; · &nbsp; **[Download ZIP ↓](https://github.com/IchinoseLoki/anilens/archive/refs/heads/main.zip)**

[![AniLens · A closer look at your anime history](./cover.svg)](https://ichinoseloki.github.io/anilens/)

AniLens lets you explore an anime watch list in your browser. You can check which scores you give most often, count episodes and spot entries with missing dates. The included demo works without an account or a file of your own.

## Find the missing date

1. [Open AniLens](https://ichinoseloki.github.io/anilens/). You’ll see a demo with **24 fictional titles**. Check **Needs review** above the list.
2. One title remains, **Dust and Snow**. It's marked **Completed**, but the **Finished** column shows a dash. The **Review** column tells you why it was flagged.

Uncheck **Needs review** and select **Watching** from **All statuses**. The list drops to three titles. The totals and ratings chart update to match those three.

**Prefer the ZIP?** Extract the folder and open `index.html` in your browser. Keep `library.js` beside it.

## Open your own list

Use a MyAnimeList-compatible **anime XML** export. If the filename ends in `.xml.gz`, extract it first so you have a file ending in `.xml`.

Click **Open XML** and choose the file, or drag it onto the page. To see your favorites, select **Completed** and sort by **Highest rating**. Type part of a title in **Find a title** to narrow the results further.

Your list stays in this tab. AniLens never uploads it or changes the original file. Click **Use demo** or reload the page to clear the imported list.

<details>
<summary><strong>Why do my numbers look different?</strong></summary>

- The totals describe the visible rows. Clear the search, choose **All statuses** and untick **Needs review** to see everything.
- **Mean score** ignores zero and blank scores. Only ratings from 1 to 10 count.
- **Episodes** adds the recorded progress for each entry once. It skips rewatches and counts duplicate entries separately.
- **Latest activity** uses the finish date, or the start date if there's no finish date. The file doesn't say when you watched each episode.
- **Needs review** catches reversed dates, missing finish dates on completed titles, and progress that conflicts with a known episode total.

</details>

<details>
<summary><strong>My file won't open</strong></summary>

Check that the file is an uncompressed anime XML export no larger than 12 MiB. AniLens can't open manga lists, JSON, or XML files with a document type declaration. If you see an error, the previous list stays on screen.

If you downloaded the app and the demo is blank, extract the entire ZIP again. Open `index.html` from the same folder as `library.js`.

</details>

<details>
<summary><strong>Check the parser</strong></summary>

Double-click `tests.html` in the same folder. Your browser runs the checks locally. Look for `12 / 12 checks passed`.

</details>
