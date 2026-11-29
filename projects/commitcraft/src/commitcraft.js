const TYPES = new Set(["feat", "fix", "docs", "style", "refactor", "perf", "test", "build", "ci", "chore", "revert"]);

export function parseCommit(subject) {
  const match = /^(\w+)(?:\(([\w./*-]+)\))?(!)?: (.+)$/.exec(subject.trim());
  if (!match) return { valid: false, subject, errors: ["Expected: type(scope): description"] };
  const [, type, scope = null, breaking = "", description] = match;
  const errors = [];
  if (!TYPES.has(type)) errors.push(`Unknown type "${type}"`);
  if (!description || description[0] !== description[0].toLowerCase()) errors.push("Description should start with a lowercase letter");
  if (description.endsWith(".")) errors.push("Description should not end with a period");
  return { valid: errors.length === 0, type, scope, breaking: Boolean(breaking), description, subject, errors };
}

export function validateCommit(message) {
  const lines = message.trim().split(/\r?\n/);
  const parsed = parseCommit(lines[0] ?? "");
  const breakingFooter = lines.some(line => /^BREAKING CHANGE: .+/.test(line));
  if (breakingFooter) parsed.breaking = true;
  return parsed;
}

export function generateChangelog(messages, version = "Unreleased") {
  const groups = new Map();
  for (const message of messages) {
    const commit = validateCommit(message);
    if (!commit.valid) continue;
    const section = commit.breaking ? "Breaking Changes" :
      commit.type === "feat" ? "Features" :
      commit.type === "fix" ? "Bug Fixes" :
      commit.type === "perf" ? "Performance" :
      ["docs", "test", "build", "ci", "refactor", "chore", "style"].includes(commit.type) ? "Maintenance" : null;
    if (!section) continue;
    if (!groups.has(section)) groups.set(section, []);
    const scope = commit.scope ? `**${commit.scope}:** ` : "";
    groups.get(section).push(`- ${scope}${commit.description}${commit.breaking ? " (BREAKING)" : ""}`);
  }
  const order = ["Breaking Changes", "Features", "Bug Fixes", "Performance", "Maintenance"];
  const output = [`## ${version}`];
  for (const section of order) {
    const entries = groups.get(section);
    if (entries?.length) output.push("", `### ${section}`, ...entries.sort());
  }
  return output.join("\n") + "\n";
}
