![AniLens · A closer look at your anime history.](./cover.svg)

AniLens turns a MyAnimeList XML export into a searchable watch history. Scores, episode totals and missing dates update as you filter, all on your device. Try the fictional demo and select **Needs review** to find the entry with a missing date.

## Open a list

1. Choose **Code → Download ZIP** and extract it.
2. Open `index.html` in a recent browser. Keep `library.js` in the same folder.
3. Try the fictional demo or drop a local `.xml` file onto the page. Decompress `.xml.gz` exports first.

The counts, mean score and chart reflect the current filters. For example, select **Completed**, sort by **Highest rating**, then check **Needs review** to see highly rated titles with missing finish dates or conflicting episode totals.

## What the numbers mean

- The mean uses scores from 1 to 10. Blank and zero scores are excluded.
- Episode counts add the recorded progress once per title. Rewatches are excluded.
- A review flag identifies reversed dates, missing completion dates, completed entries below their known episode total and progress above the known total.
- A blank episode total means the total is unknown. A missing or invalid date appears as a dash.
- The latest activity sort uses the finish date when available, otherwise the start date. The XML does not provide dates for individual episodes.

## Privacy and limits

Files are read in memory. Closing or reloading the page discards the imported data. There are no accounts, remote requests, analytics or writes to the original file.

Use an uncompressed anime XML file up to 12 MiB. This version does not read manga lists, JSON or XML with a document type declaration. Repeated entries are counted separately. The demo uses fictional examples only.

## Tests

Open `tests.html` in the same folder. It runs the parser and reporting checks locally using the browser’s XML parser. No installation is needed.
