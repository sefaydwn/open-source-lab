import test from "node:test";
import assert from "node:assert/strict";
import { analyzeLog } from "../src/analyzer.js";

test("empty input is reported", () => {
  assert.equal(analyzeLog("  ").empty, true);
});
test("detects Java/Kotlin JVM target mismatch", () => {
  const result = analyzeLog("Inconsistent JVM-target compatibility detected for compileDebugJavaWithJavac (1.8) and compileDebugKotlin (17)");
  assert.equal(result.results[0].id, "jvm-target-mismatch");
  assert.equal(result.summary.errors, 1);
});
test("detects multiple independent issues only once", () => {
  const result = analyzeLog("Manifest merger failed.\nManifest merger failed.\nSDK location not found.");
  assert.equal(result.results.length, 2);
});
test("unknown log returns no false positive", () => {
  assert.equal(analyzeLog("Task completed successfully").results.length, 0);
});
