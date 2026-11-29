# CommitCraft

A zero-dependency Node.js CLI for validating [Conventional Commits](https://www.conventionalcommits.org/) and generating Markdown changelogs from Git history.

## Requirements

- Node.js 18+
- Git (only needed for changelog generation)

## Usage

Run directly from the project directory:

```bash
node src/cli.js check "feat(ui): add settings screen"
node src/cli.js check "fix(auth): handle expired token"
node src/cli.js check-file .git/COMMIT_EDITMSG
node src/cli.js changelog --from v1.0.0 --to HEAD --version 1.1.0
```

Install locally as a CLI:

```bash
npm link
commitcraft check "feat(core): add cache"
```

## Supported types

`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Breaking changes can be marked with `!` (for example, `feat(api)!: remove v1 endpoint`) or a `BREAKING CHANGE:` footer.

## Tests

```bash
npm test
```

## Scope and limitations

- Changelog generation reads local Git history; it does not contact a remote service.
- The default range is the last 20 commits. Set `--from` and `--to` to select another range.
- Invalid commit subjects are excluded from generated changelogs.
- This is a lightweight validator, not a complete implementation of every Conventional Commits edge case.

MIT licensed.
