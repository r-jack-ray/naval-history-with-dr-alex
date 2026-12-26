# Compile, apply and verify one selection

Use the [controller plan](2026-12-25_T19-08-32-0600_beginner-full-archive-plan.md) and [research worksheet instructions](2026-12-25_T19-47-19-0600_beginner-research-and-review.md). Work from the repository root. Each batch has its own worksheet. Compilation freezes an exact list for implementation and performs no site writes. Skip compilation entirely when there are no accepted changes.

## Compile a ready file

Use the following PowerShell block with the exact requested `scope`. Set `only` for a narrower selection. Only `None` selects the whole named batch or segment. An explicit empty set is rejected. One worksheet matching the batch and one priority file must exist. Run once per selected batch or segment. A partial worksheet is valid. Unrecorded decisions stay open.

The selector reads only the priority table and worksheet. It checks recorded approvals and structure. It cannot verify reviewer independence, factual accuracy or source freshness. Review those separately. If a selected row fails, reconcile it or explicitly narrow to the independently valid decisions within scope. Never weaken the checks to include a failed row.

```powershell
& 'C:\Toolbox\python-3.14.6\python.exe' -X utf8 -c @'
from pathlib import Path
import csv, datetime, re
base = Path("task-notes/beginner-full-archive")
scope = "P1-001-B"
only = None  # None selects scope. For exact pairs use {("railways", "definition")}.
if not re.fullmatch(r"P[1-5]-\d{3}(-[A-E])?", scope):
    raise ValueError("Invalid batch or segment")
def read(path, header=None):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        data = csv.DictReader(stream, delimiter="\t", strict=True)
        names = data.fieldnames
        if not names or len(set(names)) != len(names) or (header and names != header):
            raise ValueError(("Unexpected header", path))
        return list(data)
def one(pattern):
    path, = base.glob(pattern)
    return path
work = read(one("2026-12-25_T19-38-21-0600_beginner-" + scope[:2].lower() + "-*.tsv"))
assigned = {(r["topic slug"], k): r["segment"] for r in work
            if scope in (r["batch"], r["segment"])
            for k in ("introduction", "definition") if r[k] != "retain"}
selected = set(assigned) if only is None else only
if not selected or not selected.issubset(assigned.keys()):
    raise ValueError("Unknown assignment")
template = base / "2026-12-25_T19-47-19-0600_beginner-decision-template.tsv"
columns = template.read_text(encoding="utf-8-sig").strip().split("\t")
rows = read(one("*_beginner-" + scope[:6].lower() + "-decisions.tsv"), columns)
seen, ready = set(), []
for r in rows:
    key = (r["topic slug"], r["decision"])
    if key not in selected:
        continue
    if key in seen or r["segment"] != assigned[key]:
        raise ValueError(("Duplicate or misplaced decision", key))
    seen.add(key)
    if None in r or None in r.values():
        raise ValueError(("Malformed worksheet", key))
    if r["state"] in {"draft", "hold", "omit"} and r["application"] == "none":
        continue
    if r["state"] != "accepted" or r["application"] not in {"pending", "written", "verified", "unchanged"}:
        raise ValueError(("Inconsistent status", key))
    if r["application"] != "pending":
        print(key, r["application"], "excluded")
        continue
    intro = key[1] == "introduction"
    fields = ["video id", "note slug", "question", "preview"] if intro else ["definition text"]
    unused = ["definition text"] if intro else ["video id", "note slug", "question", "preview"]
    rev = r["revision"]
    approvals = [r["naval review"].split(), r["language review"].split()]
    valid = (re.fullmatch(r"[1-9][0-9]*", rev)
             and all(len(a) == 4 and a[:2] == ["accept", "r" + rev] for a in approvals)
             and approvals[0][2] != approvals[1][2]
             and r["before"] == ("absent" if intro else "blank")
             and all(r[k].strip() for k in fields + ["evidence"])
             and not any(r[k] for k in unused))
    if valid:
        for a in approvals:
            datetime.date.fromisoformat(a[3])
    if not valid:
        raise ValueError(("Reconcile this decision before compiling", key))
    ready.append(r)
if ready:
    stamp = datetime.datetime.now().astimezone().strftime("%Y-%m-%d_T%H-%M-%S%z")
    target = base / f"{stamp}_beginner-{scope.lower()}-ready.tsv"
    with target.open("x", encoding="utf-8", newline="") as out:
        writer = csv.DictWriter(out, fieldnames=list(ready[0]), delimiter="\t", lineterminator="\n")
        writer.writeheader()
        writer.writerows(ready)
    print(target)
print(len(ready), "approved changes ready.", len(selected) - len(seen), "unrecorded decisions.")
'@
```

Retain the ready file unchanged. A corrected revision gets a new file. Reuse a matching ready file on resume. Record the exact selected decision keys and revisions, worksheet and ready filenames, current source, and eventual result in a timestamped Markdown implementation record in this folder. One record may cover multiple ready files. The authoritative approval remains in the current worksheet and evidence. No research record or ready file is an input to the site build.

## Apply only when requested

The controller serialises all canonical edits, build steps and validation through the final receipt in a shared workspace. Parallel research can continue against a known snapshot. Recheck freshness once the preceding integration releases the workspace.

1. **Freeze the requested set.** Intersect ready rows with the current request, including for reused files. A missing or empty selection authorises no writes. Require the current worksheet to show `accepted` and `pending`, with the identical payload, exact revision, evidence and both approvals. A request to apply approved changes skips unfinished research. Reject superseded or materially edited wording. Check for duplicate decision keys across files, conflicting introductions for a topic and accidental reuse of a note. Reconcile conflicts before writing. A hold does not block unrelated approved work. Explicitly list exclusions.
2. **Check freshness.** Compare current slug, identity, term usage, video tags, note membership and selected source intervals with recorded evidence. Recheck new or changed references and the effect of lost references. Confirm current video ID, manifest stem, original note slug and time, and watch destination. Save the intended fields' present values before editing. Do not widen into a shard repair.
3. **Compare original, current and desired values.** When current already equals desired, skip the write. Reuse verification only for an identical verified result. If current matches the recorded empty state and scope is unchanged, apply the approved change. If a different value now exists, hold that decision. Never silently restore a previously verified value someone has since removed. If interrupted, inspect `written` rows first. Resume verification for matching applied values. Reconcile a different live value without replaying the original edit.
4. **Apply all approved deltas in one controller pass.** For an introduction, transfer only `topicSlug`, `segmentSlug`, `videoId`, `question` and `preview` to `topicIntroductions` in `src/site/beginner-guide.ts`. Use the full archive for selection, including later pages. For a definition, set only the selected blank `summary` in `src/derived/video-segments/topics.json`. Preserve all other fields, ordering, aliases and unchanged entries. Never feed the worksheet or ready file directly to `import:video-topic-summaries`. It accepts blank summaries as removals and can apply other rows despite conflicts. For large updates, preflight a two-column `topic slug` and `summary` export with only approved nonblank definitions against a disposable registry copy using explicit `--input` and `--topics-input`. Require zero unresolved slugs, exact expected count and a field-level comparison before applying to a still-matching source.
5. **Check the whole delta.** Compare the intended changes with the actual before/after records, including exact wording. Keep other fields, selections, transcripts, time notes, schemas and taxonomy untouched. Mark changed decisions `written` until their output passes. If the selection module is split later, include any new render input in the fingerprint and regression test. Avoid client payload or template changes for ordinary additions.

## One validation run per integrated set

- **Research, compilation, deferrals or unchanged verified work.** Check scope, worksheet and evidence. No production build. A matching source value without matching output evidence still needs verification.
- **Changed site output.** After final edits, run the authorised production graph once. On this machine use `& 'C:\Program Files\nodejs\npm.cmd' run check:ci` with first-attempt Bun elevation. Allow at least 15 minutes for the build and additional time for checks. Do not stack `check`, a separate type check, generation or another build in front of it. The graph runs type checks and tests, source validation, cache-aware archive generation, Astro and Pagefind as needed, then production validation. For Astro or interface changes also run `site:check:generated` on the fresh archive after `check:ci`. Do not assume an unchanged manifest or Pagefind ID means an introduction failed to render.
- **Output checks.** Run `& 'C:\Program Files\nodejs\npm.cmd' run check:search-ranking -- --interactions-only` once on the fresh output for the entire integrated set. Time this separately. Keep the existing suite until an equivalent faster check has been implemented and proved. Then use exhaustive file checks of affected output plus changed and boundary browser cases for copy-only runs, with the full suite at release checkpoints and for shared behaviour changes. It compares disclosures across notes, checks topic lists and navigates the introductions. Its directory and Search checks use the Burke fixture. Additionally check changed term text on topic landings and directory cards, and verify changed Search cards, including ambiguous names. Check example links, watch offsets, ordering, page boundaries and direct guide access. Confirm keyboard, anchor clearance and phone-width behaviour for new long entries, with and without scripts. Compare the union of changed routes once and attribute results to each included decision.
- **Indexing.** Keep the introduction and disclosure regions excluded from Pagefind. A topic summary also appears on the indexed topic landing and can legitimately affect results. A definition may occur in ordinary note prose. Preserve the original ranking controls. Compare coverage against the live pre-edit baseline, counting distinct note slugs for newly covered, partial and fully defined notes.
- **Receipt and recovery.** Record source versions, actual changes and exclusions, the archive manifest hash, site fingerprint, Pagefind identity, commands, durations, failures and output comparisons by batch and segment. Update `application` to `verified` for proven writes or `unchanged` for verified existing values. Leave failed rows `written`. For a validation failure with unchanged inputs and intact current output, rerun the failed checks. After changing rendered inputs, repeat the cache-aware production graph on the corrected set. If rollback is necessary, restore only owned fields still at attempted values. Keep the original record. Return a still-approved row to `pending` only after confirming its original blank or absent value. Treat changes to an already verified nonblank field as separately scoped corrections. Verify the resulting output before claiming success. Do not transfer a passing result from one build to a different set.
- **Publication.** Pushing to `master` runs the [Pages workflow](../../.github/workflows/deploy-site.yml), including fresh CI, even for planning files. The controller does not push as part of research or local verification. When publication is requested, distinguish local evidence from the workflow and deployment result.
