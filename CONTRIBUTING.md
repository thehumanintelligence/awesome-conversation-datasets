# Contributing

One dataset per pull request. Corrections to an existing line are welcome too.

## What goes in

Conversations between two or more parties, as text or audio, that someone else can obtain from an official source. We do not list datasets that were withdrawn, that have a dead link, or that contain leaked private data.

## Fields

Add one row to `datasets.csv` and the matching row in `README.md`.

| Field | What to write |
|---|---|
| section | The section it belongs to |
| name, url | Official page: dataset card, repository, paper or project site |
| size | Conversations or hours, as stated by the source |
| languages | As stated by the source |
| modality | text, audio, video, or a mix |
| origin | Real people talking, people playing roles, scraped from the web, talks with an AI, written by a model |
| licence | Exactly as stated |
| commercial_use | yes, no or unclear |
| access | open, form or paid |
| last_update | Last change to the page, or the version given |
| checked_on | The day you opened the source (YYYY-MM-DD) |
| source_url | Where you read the size |
| note | Known limits, consent or privacy problems, with a link |

If the source does not state a value, write `not stated`. Do not estimate and do not copy numbers from another list.

Then run:

```
node scripts/check-links.mjs
```

## Submitting your own dataset

This is allowed. Say in the pull request that you are an author or maintainer. It is held to the same rules as any other line, and the description stays factual. The maintainers of this list have their own dataset in it, marked as such.
