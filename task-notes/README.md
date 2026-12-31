# Task Notes

Use this directory for transient in-project task notes, including AI session summaries and temporary human task documentation.

After tasks are completed from this directory, they become a historical record that should remain unchanged if possible.

Do not store generated reports here. Put validation output, smoke-test output, CSV/JSON report data, and Markdown report files under `../reports/`.

Use durable project files such as `README.md`, `AGENTS.md`, or another stable documentation file for guidance that should apply outside a task note.

## Filename Format

Use timestamp-first names so notes sort chronologically in file browsers while remaining searchable by task name:

```text
yyyy-MM-dd_THH-mm-ss_<summary-name>.md
```

Rules:

- Use local time without a UTC offset or time zone suffix.
- Use an ASCII, lowercase, hyphenated summary name with no spaces.
- Keep the file extension as `.md`.

Example:

```text
2026-06-14_T05-29-19_some-task-short-description.md
```

Use the same local date and time in the file header in ISO 8601 format, with colons between hours, minutes and seconds.

```text
Timestamp: 2026-06-14T05:29:19
```
