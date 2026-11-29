# BuildLens

BuildLens is a small, offline-first diagnostic tool for Android and Gradle build logs. Paste the output into the browser UI to identify common failure signatures and see a plain-language explanation, a recommended investigation path, and a copyable example.

## Run locally

No build step or third-party package is required for the web app. Serve this directory with any static HTTP server (ES modules do not work reliably from `file://`):

```bash
cd projects/buildlens
python3 -m http.server 8080
```

Open http://localhost:8080.

Run the analyzer tests with Node.js 18 or newer:

```bash
npm test
```

## Current diagnostics

- Java/Kotlin JVM target mismatch
- Missing Android SDK or platform
- Manifest merge failures
- Dependency resolution failures
- Duplicate classes
- Kotlin metadata incompatibility
- Gradle daemon memory failures
- Missing Android namespace
- Android resource linking errors
- compileSdk / Android Gradle Plugin warnings
- Runtime permission failures
- Generic Gradle task failures

## Privacy

All analysis runs locally in the browser. Build logs are not uploaded, stored, or transmitted by this application. Clipboard access is only used when the user selects a copy action.

## Limitations

BuildLens uses a curated set of regular-expression signatures. It does not execute Gradle, inspect project files, or guarantee that a suggested action is correct for every project. Always inspect the first underlying compiler or plugin error before changing build configuration.

## Add a diagnostic rule

Add a rule to `src/analyzer.js` with a stable `id`, severity, title, matching patterns, explanation, fix, and optional example. Add a test under `tests/` for both the expected match and any important non-match.
