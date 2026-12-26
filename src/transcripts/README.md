# Transcript Store

This directory is the local transcript archive. Timestamped TXT files are the transcript source of record.

`manifest.json` is authoritative for what is stored. `fetch-status.json` is the
live resumable-ingestion status; use its `stats` and `failures` rather than a
manually maintained transcript count or unavailable-video list.

## Layout

```text
src/transcripts/
  manifest.json      Index of locally stored transcript files.
  fetch-status.json  Batch fetch progress and failures.
  txt/               Stored timestamped plain-text transcripts.
```

## File Naming

Use a readable filename stem that keeps the YouTube video ID at the end:

```text
txt/2026-06-14_T05-29-19_title-slug_videoId.txt
```

The timestamp is the video's canonical UTC date: an eligible completed stream's
actual start when available, its scheduled start only as a completion-proven
fallback, or the raw YouTube publication time. Upcoming, live, processing, and
zero-duration videos are deferred and do not receive stored transcript files.
Videos at or below 61 seconds are also excluded from TXT pulls; the extra second
prevents nominal 60-second clips reported with YouTube container padding from
slipping through. The cutoff applies to batch, explicit retry, and forced pulls.
The ID must remain in the filename. Once a record is stored, its manifest
`fileStem` remains authoritative during refetches even if title or timestamp
metadata later changes.

Manifest schema 3 stores the normalized value as `videoDateAt` and its source as
`videoDateKind`; it does not overload a publication-named field with stream time.

## Workflow

Use the base batch command for a bounded manual pull:

```powershell
npm run alternate:fetch:transcripts -- --limit 1 --request-delay-ms 5000
```

The default store root is `src/transcripts`. The batch fetcher writes canonical
TXT and updates `manifest.json`, skips records with valid stored TXT, and writes
resumable status after each attempt. Pass `--force` only when you intentionally
want to refetch a valid transcript.

To fetch missing transcripts with cautious request pacing, run

```powershell
npm run alternate:fetch:transcripts:safe
```

This command reads `src/channel/episodes.json`, skips valid stored
transcripts, defers videos whose metadata does not yet prove completion and
processing, uses one shared 60-second request limiter, and writes schema-2
`fetch-status.json` after each attempt. It preserves saved failures instead of
automatically retrying unavailable transcripts, and it does not force-refetch
valid TXT. For a recovery run with the same delay, use
`npm run alternate:fetch:transcripts:all:safe`. It includes eligible missing
transcripts with saved failures and still skips valid TXT and ignored videos.
The base command also accepts `--retry-failed`.

At completion the command prints a deterministic handoff containing new TXT
paths, deferred records, failures from the run, and still-pending ready records.
A rate-limit or blocking failure opens a circuit breaker: no later eligible
video is requested in that run, and those records remain pending for the next
safe run. The status checkpoint and already-written manifest/TXT files preserve
partial progress if another failure interrupts the process. Newly stored TXT
paths remain in `pendingHandoffTxtPaths` until the handoff is successfully
written to standard output. An interrupted run therefore re-emits those paths;
successful delivery acknowledges and clears them so later runs do not duplicate
the curation handoff.

For each new TXT in the handoff, run one separate
`$naval-transcript-to-site-content` task. Then run at least two independent,
sequential `$naval-site-content-auditor` tasks for the resulting exact shard.
Use [parallel reviewers](../../AGENTS.md#parallel-transcript-review) within each
pass. The coordinator reconciles overlapping ranges and writes the selected
shard. Keep these tasks separate from acquisition and from one another.
Finish each task’s checks and follow its [outcome logging rules](../../AGENTS.md)
before starting the next one. A blocked curator cannot log success. An auditor
must record the outcome of every selected-shard attempt, including a failure.

For an individual curation or audit request, work on the supplied file and
report [beginner guidance candidates](../../.agents/beginner-guidance.md#handoff-to-the-coordinator)
and any broken examples in that task’s response. Use the final guide for
[separate editorial review](../../.agents/beginner-guidance.md#separate-editorial-review)
when requested. Acquisition and topic synchronisation do not generate definitions or examples.

Videos in `src/channel/ignored-videos.json` are excluded before batch accounting
and remain excluded during forced or retry batches. They do not belong in the
transcript failure list because the whole video is outside project scope.

Vertical streams are excluded before caption downloads using actual video
format dimensions from YouTube player metadata. Thumbnail sizes do not establish
orientation. Confirmed exclusions are saved as `blockedVerticalStreamIds` in
`fetch-status.json`; later runs skip these IDs without requests, including
`--force` and `--retry-failed`. The summary reports `vertical-stream-blocked`.
Landscape and square streams remain eligible. Missing or conflicting stream
dimensions produce a saved failure for review and explicit retry, with no TXT
or curation handoff. This check also applies with `--no-metadata-lookup`.

The `npm run fetch:video-links` command reconciles inventory and
official metadata before caption scraping. Keep `npm run fetch:video-metadata`
as the independently rerunnable metadata repair command. That metadata step
retains upcoming livestream air dates and automatically refreshes a
deferred record about 24 hours after its latest scheduled time. A postponed
stream therefore records its new air date instead of becoming a transcript
failure; a completed stream becomes eligible for the following transcript
batch. A full `npm run fetch:video-links` also forces a targeted metadata
refresh when its current duration data contradicts a stored non-ready record,
so an obsolete future schedule cannot keep an already completed stream
deferred.

Generate a diagnostic report from the saved failures without contacting YouTube
or retrying any transcript:

```powershell
npm run report:transcript-problems
```

The command reads `fetch-status.json` and writes
`reports/transcript-problems.md`. Its probable reasons are labeled with a
confidence level and remain limited to evidence saved by prior fetch runs.

By default, the batch fetcher reads `src/channel/video-metadata.json` for title
and canonical video-date naming. Correct incomplete naming in the canonical
episode or metadata source before retrying. `--no-metadata-lookup` remains a
deliberate recovery option that uses episode-provided metadata and bypasses the
readiness and short-duration preflight.
