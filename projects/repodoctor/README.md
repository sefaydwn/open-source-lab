# RepoDoctor

RepoDoctor is a lightweight, local-first repository hygiene scanner. It checks for missing project essentials, oversized files, and a small set of high-confidence credential patterns.

## Requirements

- Python 3.10+
- No third-party dependencies

## Usage

Run from a checkout:

```bash
python repodoctor.py .
python repodoctor.py /path/to/project --json
python repodoctor.py . --max-file-mb 10 --exclude fixtures
python -m unittest discover -s tests -v
```

Exit codes:
- `0`: no credential pattern was detected (warnings and informational findings may still exist).
- `1`: at least one possible credential was detected.
- `2`: invalid path or command-line configuration.

## Checks

| Code | Check |
|---|---|
| DOC001 | README missing |
| LEGAL001 | License file missing |
| GIT001 | .gitignore missing |
| CI001 | GitHub Actions workflow missing |
| TEST001 | Recognizable tests missing |
| SIZE001 | File exceeds configured size |
| SEC001 | High-confidence credential pattern |

## Privacy and safety

The scanner runs on the local filesystem and makes no network requests. It never prints the matched credential value. A finding is a warning to investigate, not proof that a secret is valid. If a real credential was committed, revoke or rotate it and address repository history; deleting the current file alone is not sufficient.

The scanner deliberately does not claim comprehensive secret detection. It does not inspect Git history, binary files, ignored directories, or every possible credential format. Review its ignore rules before using it in security-sensitive workflows.

## Development

```bash
python -m unittest discover -s tests -v
```

Keep checks deterministic and avoid emitting secret values in messages or JSON output.
