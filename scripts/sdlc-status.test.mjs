import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import {
  cloudAgentReason,
  inspectMarkdown,
  renderReport,
  scanRoot,
} from "./sdlc-status.mjs";

test("cloudAgentReason flags a pod and an /agent workspace", () => {
  assert.match(
    cloudAgentReason(
      { CURSOR_WORKLOAD_CGROUP: "/sys/fs/cgroup/pod-abc/cursor-agent" },
      "/Users/me/app"
    ),
    /pod/
  );
  assert.match(
    cloudAgentReason({}, "/agent/repos/Scavenger-Hunt"),
    /under \/agent/
  );
  assert.equal(cloudAgentReason({}, "/Users/me/app"), null);
});

test("inspectMarkdown reads status and question responses", () => {
  const answered = inspectMarkdown(`Status: approved

## Open questions

- Q: How many hunts?
  - Response: not sure yet
- Q: Which region?
`);
  assert.equal(answered.status, "approved");
  assert.equal(answered.questions, "1 answered, 1 unanswered");

  const none = inspectMarkdown(`Status: draft

## Open questions

None.
`);
  assert.equal(none.status, "draft");
  assert.equal(none.questions, "none");

  const missing = inspectMarkdown("Slug: example\n");
  assert.equal(missing.status, "no Status line");
  assert.equal(missing.questions, "section missing");
});

test("scanRoot finds a slug in whichever stage folder holds it", () => {
  const root = mkdtempSync(path.join(tmpdir(), "sdlc-status-"));
  try {
    const defineDir = path.join(
      root,
      "agents",
      "01_define",
      "outputs",
      "paid-host"
    );
    const designDir = path.join(
      root,
      "agents",
      "02_design",
      "outputs",
      "paid-host"
    );
    mkdirSync(defineDir, { recursive: true });
    mkdirSync(designDir, { recursive: true });
    writeFileSync(
      path.join(defineDir, "brief.md"),
      "Status: approved\n\n## Open questions\n\nNone.\n"
    );
    writeFileSync(
      path.join(designDir, "contract.md"),
      "Status: draft\n\n## Open questions\n\n- Q: Keep Redis?\n"
    );
    const found = scanRoot(root).get("paid-host");
    assert.ok(found);
    assert.equal(found.length, 3);
    assert.equal(found[0].file, "brief.md");
    assert.equal(found[0].status, "approved");
    assert.equal(found[1].file, "contract.md");
    assert.equal(found[1].questions, "0 answered, 1 unanswered");
    assert.equal(found[2].file, "test-plan.md");
    assert.equal(found[2].status, "file missing");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("renderReport lists the same slug in each checkout that has it", () => {
  const parent = mkdtempSync(path.join(tmpdir(), "sdlc-status-roots-"));
  const primary = path.join(parent, "primary");
  const worktree = path.join(parent, "worktree");
  try {
    for (const root of [primary, worktree]) {
      const dir = path.join(
        root,
        "agents",
        "04_verify",
        "outputs",
        "paid-host"
      );
      mkdirSync(dir, { recursive: true });
      writeFileSync(
        path.join(dir, "verify-report.md"),
        "Status: draft\n\n## Open questions\n\nNone.\n"
      );
    }
    const report = renderReport([primary, worktree]);
    assert.match(report, /Searched 2 checkouts/);
    assert.match(report, new RegExp(primary));
    assert.match(report, new RegExp(worktree));
    assert.equal(report.match(/^paid-host$/gm)?.length, 2);
    assert.match(report, /01_define {2}\(none\)/);
    assert.match(report, /verify-report.md {2}draft {2}questions: none/);
  } finally {
    rmSync(parent, { recursive: true, force: true });
  }
});
