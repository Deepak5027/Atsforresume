import { runDeterministicAtsAudit } from "../lib/scoring/deterministic-rules";
import { analyzeJobMatch } from "../lib/scoring/keyword-matcher";
import { runFullAnalysis } from "../lib/scoring/engine";
import { GOOD_ATS_RESUME, PROBLEMATIC_RESUME, SAMPLE_JOB_DESCRIPTION } from "../data/sample-resumes";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

console.log("--- RUNNING RESUMEIQ SCORING ENGINE TESTS ---");

// Test 1: Good ATS Resume Audit
console.log("Test 1: Auditing High-Quality ATS Resume...");
const goodAudit = runDeterministicAtsAudit(GOOD_ATS_RESUME);
console.log(`Good Resume ATS Score: ${goodAudit.overallScore} (Band: ${goodAudit.probabilityBand})`);
assert(goodAudit.overallScore >= 80, `Expected score >= 80, got ${goodAudit.overallScore}`);
assert(goodAudit.contactDetected.email === "alex.chen@email.com", "Expected email to be detected");
assert(goodAudit.detectedHeadings.includes("experience"), "Expected experience heading to be detected");
assert(goodAudit.metricsDensity.percentageWithMetrics > 30, "Expected > 30% metrics in bullets");
console.log("✓ Test 1 Passed!");

// Test 2: Problematic Resume Audit
console.log("\nTest 2: Auditing Problematic Resume...");
const badAudit = runDeterministicAtsAudit(PROBLEMATIC_RESUME);
console.log(`Bad Resume ATS Score: ${badAudit.overallScore} (Band: ${badAudit.probabilityBand})`);
assert(badAudit.overallScore < 70, `Expected score < 70, got ${badAudit.overallScore}`);
assert(badAudit.issues.length >= 2, "Expected multiple critical/warning issues");
const missingEmail = badAudit.issues.some((i) => i.id === "missing-email");
assert(missingEmail, "Expected missing-email issue to be triggered");
console.log("✓ Test 2 Passed!");

// Test 3: Job Match Analyzer
console.log("\nTest 3: Analyzing Job Match vs Senior Full-Stack JD...");
const matchReport = analyzeJobMatch(GOOD_ATS_RESUME, SAMPLE_JOB_DESCRIPTION, "Senior Full-Stack Software Engineer");
console.log(`Job Match Score: ${matchReport.overallScore} (Band: ${matchReport.probabilityBand})`);
assert(matchReport.overallScore >= 75, `Expected match >= 75, got ${matchReport.overallScore}`);
assert(matchReport.keywords.found.length > 3, "Expected multiple hard/soft skills found");
assert(matchReport.seniorityFit.assessment === "Aligned", "Expected seniority to be aligned");
console.log("✓ Test 3 Passed!");

// Test 4: Anti-Stuffing Guard
console.log("\nTest 4: Testing Anti-Stuffing Guard...");
const stuffedResume = `${GOOD_ATS_RESUME}\n` + "Kubernetes ".repeat(25);
const stuffedMatch = analyzeJobMatch(stuffedResume, SAMPLE_JOB_DESCRIPTION);
const hasOverused = stuffedMatch.keywords.overused.some((k) => k.keyword === "kubernetes");
assert(hasOverused, "Expected Kubernetes to be flagged as overused");
console.log("✓ Test 4 Passed: Anti-stuffing successfully flagged unnatural repetition!");

// Test 5: Full Unified Analysis Entry Point
console.log("\nTest 5: Running Full Analysis Coordinator...");
const fullResult = runFullAnalysis(GOOD_ATS_RESUME, {
  jdText: SAMPLE_JOB_DESCRIPTION,
  targetTitle: "Senior Full-Stack Engineer",
});
assert(fullResult.overallScore > 0 && fullResult.overallScore <= 100, "Valid score range");
assert(fullResult.executiveSummary.length > 20, "Generated executive summary");
console.log("✓ Test 5 Passed: Full pipeline succeeded!");

console.log("\n🎉 ALL SCORING ENGINE TESTS PASSED SUCCESSFULLY!");
