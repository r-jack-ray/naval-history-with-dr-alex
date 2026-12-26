# Segment Seed Schema

Curated site content lives in `src/derived/video-segments/`. Its canonical
runtime definitions live in `src/content/schemas/`:

- `video-segment.ts` defines per-video shards and segment/evidence records.
- `topic-store.ts` defines `topics.json` and individual topic records.
- `curated-content.ts` defines the reconstructed in-memory archive shape.

## Files

- `topics.json`: synchronized shared browsing/search topic records, generated from topic usage in the video shards while preserving existing enriched metadata. New registry records start with a blank description. Topic descriptions are optional manual metadata: do not generate, infer, refresh, normalize, or clear them, and preserve any nonblank description a person adds later. Curators and auditors never hand-edit this file; their required same-run synchronizer is its only routine writer.
- `<manifest.fileStem>.json`: one file per site-visible video, containing that video's topic slugs and segments. The stored `fileStem` in `src/transcripts/manifest.json` is canonical; the record's `paths.txt` basename must be exactly `<fileStem>.txt`, and the name must not be recomputed from current metadata.
- `src/derived/topic-normalization-patterns.tsv`: manually curated steady-state policy for topic creation, display names, aliases, and exceptions, read-only during shard curation.

Do not recreate a monolithic curated-content file. The manifest and shards under `site/src/data/generated/archive/` are generated output.

## Video File

```json
{
  "videoId": "uURe69Wnh-Q",
  "topics": [],
  "segments": []
}
```

- `videoId` must exist in `src/channel/episodes.json`.
- The example shows an intentionally empty guide. Use it only after full review finds no [eligible passage](../../../../AGENTS.md#time-note-eligibility). Keep the selected video’s own ID and complete the normal validation, synchronisation and logging steps.
- `topics` contains stable lowercase, hyphenated slugs. After writing the selected shard, the curator or auditor runs `C:\Program Files\nodejs\npm.cmd run sync:video-topics` with sandbox elevation on the first attempt and appends its completion row only after synchronization succeeds. `generate:site-data` checks completeness without writing canonical source.
- Resolve new slugs through active `creation` rules in `src/derived/topic-normalization-patterns.tsv`. Preserve established slugs unless the active creation policy canonicalizes them.
- Treat `review`, disabled, ambiguous, or inapplicable candidates affecting the selected shard as finalization blockers and identify them in the handoff. Selected-shard work does not edit the normalization catalog, hand-edit `topics.json`, or perform corpus-wide topic rewrites; the deterministic synchronizer is the only registry writer.
- Use `fiction-...` for referents that exist only inside a fictional work. Counterfactual real history, real proposed or unbuilt designs, possible future systems, and genre/format topics do not use that prefix. When fiction illustrates a real-world point, include both the fictional referent and the ordinary transcript-backed topics for the real lesson.
- `topics` is a curated summary subset for the video page; it does not need to repeat every more-granular segment topic.
- `segments` contains only records for this `videoId`.

## Topic Seed

```json
{
  "slug": "anti-submarine-warfare",
  "title": "Anti-Submarine Warfare",
  "summary": "",
  "aliases": ["ASW", "anti-submarine", "Antisubmarine Warfare"]
}
```

- Keep slugs lowercase and hyphenated.
- Routine transcript curation does not manually create or edit topic records. Before the run records success, the elevated synchronizer derives missing records from shard usage and preserves existing enriched titles, summaries, and aliases.
- Outside active normalization rules, edit aliases or consolidate taxonomy only when validation identifies a problem or the user explicitly requests taxonomy work.

## Segment Seed

```json
{
  "slug": "carrier-group-force-structure",
  "title": "How ships protect an aircraft carrier",
  "kind": "notable_point",
  "start": "2:59:42",
  "end": "3:00:48",
  "topics": ["air-defence", "anti-submarine-warfare", "carrier-groups"],
  "summary": "In this proposed carrier group, destroyers guard against air attack while frigates hunt submarines.",
  "body": "The carrier provides the aircraft, but other ships help protect it. Destroyers provide air defence. The frigates specialise in anti-submarine warfare (ASW), searching for submarines that could threaten the carrier. The proposed group also includes submarines of its own.",
  "sourcePath": "src/transcripts/txt/example_uURe69Wnh-Q.txt",
  "evidence": [
    {
      "start": "2:59:42",
      "end": "3:00:48",
      "note": "Proposed carrier group, escort roles and accompanying submarines."
    }
  ]
}
```

Required fields:

- `slug`: stable unique segment key and route slug under `/segments/`.
- `title`: concise page title.
- `kind`: one of `chapter`, `notable_point`, `qa`, or `transcript_excerpt`.
- `start`: timestamp label, `m:ss` or `h:mm:ss`.
- `topics`: topic slugs.
- `summary`: short search/result summary; required unless `kind` is `qa`.
- `body`: human-readable segment note.
- `sourcePath`: repo-relative TXT transcript path.
- `evidence`: one or more timestamp windows from the transcript.

The containing video file's root `videoId` is authoritative. Every segment in
that file inherits the root identity and must not repeat `videoId`.
Authored segments also do not repeat a separate `id`; the loader derives the
runtime and generated `id` from `slug` for archive compatibility.

Optional fields:

- `end`: segment end timestamp.
- `summary`: optional when `kind` is `qa`; `answerShort` supplies the concise result text.
- `question`: required when `kind` is `qa`.
- `answerShort`: required when `kind` is `qa`.

For every first-pass transcript, scan the full duration for substantive transcript-visible Q&A regardless of source type or title. Create one segment per eligible exchange with an identifiable prompt and response and preserve lecture blocks under their proper segment kinds. A reply alone does not establish what someone asked. Preserve an in-scope explanation as a lecture note when the prompt is unclear. Do not defer Q&A to a later audit. For a genuine `qa` segment, set `start` to the question or nearest reliable transcript timestamp. Keep `question` faithful to the prompt and `answerShort` faithful to the actual respondent’s answer. Identify speakers where needed to distinguish their views. Do not combine unrelated audience questions into a generic Q&A overview.

When [reclassifying an existing note](../../../../AGENTS.md#revising-an-existing-guide) as `chapter` or `notable_point`, keep `slug`, provide `summary` and remove `question` and `answerShort`. Keep only evidence for the retained explanation and align the timestamps before the wording pass.

## Public Content Intent

The example illustrates the format. Use only details and explanations supported by the selected transcript. The [beginner guidance](../../../beginner-guidance.md#within-one-transcript-task) applies to the existing fields. A segment’s `summary` previews a video moment. The registry’s `summary` supplies a shared definition. Neither the “Start here” question and preview nor a glossary belongs in the shard.

- Use `title` and `summary` to identify the historical or defence subject and preview the argument, technical explanation or example at that moment. A naval connection is optional.
- `body` should add learning value, not workflow status. Explain the historical, technical, strategic, or institutional point in 4-10 compact sentences when evidence supports it.
- Keep games, simulations and counterfactuals that explain history, contemporary defence or relevant technical principles. Distinguish scenario rules and events from real-world claims. Omit setup, chatter and play-by-play narration without a historical or defence lesson.
- Use transcript-supported names and alternate wording that improve search for ships, classes, navies, states, empires, peoples, armies, battles, campaigns, leaders, weapons, places, trade routes, policies, doctrine, logistics, acronyms, and time periods.
- Prefer separate segment records for distinct ideas, examples, Q&A exchanges, or topic shifts so topic pages and search results can point to precise video moments.
- Do not put creator metrics, internal filenames, processing status, or raw inventory notes in public fields.

## Validation Expectations

- Source shards and `topics.json` do not carry a custom `schemaVersion`.
- Source shards do not carry workflow status. The processing log records each
  pass's result, notes, and any unresolved work.
- Unknown root and record properties are rejected by the canonical runtime schemas.
- `sourcePath` must exist and should match the TXT path in `src/transcripts/manifest.json`.
- Segment and evidence timestamps must be within the stored transcript duration.
- `end` must be after `start`.
- Every topic slug must be lowercase and hyphenated so the synchronizer can materialize its registry record.
- Every shard root `videoId` must match its manifest-owned video. Segments inherit that JSON identity; the readable filename is a cross-check rather than the authority.
- Q&A fields belong only on `kind: qa` records.
