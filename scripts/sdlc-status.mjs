import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

const STAGES = [
  { id: "01_define", files: ["brief.md"], optional: [] },
  { id: "02_design", files: ["contract.md", "test-plan.md"], optional: [] },
  {
    id: "03_implement",
    files: ["change-log.md"],
    optional: ["deviations.md"],
  },
  { id: "04_verify", files: ["verify-report.md"], optional: [] },
];

/**
 * @param {string} text
 * @param {string} heading
 * @returns {string | null}
 */
function sectionBody(text, heading) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === `## ${heading}`);
  if (start === -1) {
    return null;
  }
  const body = [];
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith("## ")) {
      break;
    }
    body.push(line);
  }
  return body.join("\n").trim();
}

/**
 * @param {string} text
 */
export function inspectMarkdown(text) {
  const statusMatch = text.match(/^Status:\s*(\S.*?)\s*$/m);
  const status = statusMatch ? statusMatch[1].trim() : "no Status line";
  const questions = sectionBody(text, "Open questions");
  if (questions === null) {
    return { status, questions: "section missing" };
  }
  if (questions === "None." || questions === "None") {
    return { status, questions: "none" };
  }
  let answered = 0;
  let unanswered = 0;
  for (const chunk of questions.split(/\n(?=- Q:)/)) {
    if (!chunk.trim().startsWith("- Q:")) {
      continue;
    }
    const response = chunk.match(/^\s*- Response:\s*(\S.*)$/m);
    if (response) {
      answered += 1;
    } else {
      unanswered += 1;
    }
  }
  if (answered === 0 && unanswered === 0) {
    return { status, questions: "section present, no Q lines" };
  }
  return {
    status,
    questions: `${answered} answered, ${unanswered} unanswered`,
  };
}

/**
 * @param {string} root
 * @returns {Map<string, { stage: string, file: string, abs: string, status: string, questions: string }[]>}
 */
export function scanRoot(root) {
  /** @type {Map<string, { stage: string, file: string, abs: string, status: string, questions: string }[]>} */
  const bySlug = new Map();
  for (const stage of STAGES) {
    const outputs = path.join(root, "agents", stage.id, "outputs");
    if (!existsSync(outputs)) {
      continue;
    }
    for (const slug of readdirSync(outputs)) {
      const slugDir = path.join(outputs, slug);
      if (!statSync(slugDir).isDirectory()) {
        continue;
      }
      const rows = bySlug.get(slug) ?? [];
      const names = [...stage.files, ...stage.optional];
      for (const file of names) {
        const abs = path.join(slugDir, file);
        if (!existsSync(abs)) {
          if (stage.files.includes(file)) {
            rows.push({
              stage: stage.id,
              file,
              abs,
              status: "file missing",
              questions: "file missing",
            });
          }
          continue;
        }
        const inspected = inspectMarkdown(readFileSync(abs, "utf8"));
        rows.push({
          stage: stage.id,
          file,
          abs,
          status: inspected.status,
          questions: inspected.questions,
        });
      }
      bySlug.set(slug, rows);
    }
  }
  return bySlug;
}

/**
 * @param {string} cwd
 * @returns {string[]}
 */
/**
 * @param {NodeJS.ProcessEnv} env
 * @param {string} cwd
 * @returns {string | null}
 */
export function cloudAgentReason(env, cwd) {
  const cgroup = env.CURSOR_WORKLOAD_CGROUP || "";
  if (cgroup.includes("/pod-")) {
    return "CURSOR_WORKLOAD_CGROUP names a pod";
  }
  const resolved = path.resolve(cwd);
  if (
    resolved === "/agent" ||
    resolved.startsWith(`${path.sep}agent${path.sep}`)
  ) {
    return "workspace is under /agent";
  }
  return null;
}

/**
 * @param {string} cwd
 * @returns {string[]}
 */
export function discoverRoots(cwd) {
  try {
    const out = execFileSync("git", ["worktree", "list", "--porcelain"], {
      cwd,
      encoding: "utf8",
    });
    const roots = [];
    for (const line of out.split(/\r?\n/)) {
      if (line.startsWith("worktree ")) {
        roots.push(line.slice("worktree ".length));
      }
    }
    return roots.length > 0 ? roots : [path.resolve(cwd)];
  } catch {
    return [path.resolve(cwd)];
  }
}

/**
 * @param {string[]} roots
 * @param {string | undefined} slugFilter
 */
export function renderReport(roots, slugFilter) {
  const lines = [];
  lines.push(
    `Searched ${roots.length} checkout${roots.length === 1 ? "" : "s"}.`
  );
  for (const root of roots) {
    lines.push(`- ${root}`);
  }
  lines.push("");

  /** @type {{ slug: string, root: string, rows: { stage: string, file: string, abs: string, status: string, questions: string }[] }[]} */
  const hits = [];
  for (const root of roots) {
    for (const [slug, rows] of scanRoot(root)) {
      if (slugFilter && slug !== slugFilter) {
        continue;
      }
      hits.push({ slug, root, rows });
    }
  }
  hits.sort((a, b) =>
    a.slug === b.slug
      ? a.root.localeCompare(b.root)
      : a.slug.localeCompare(b.slug)
  );

  if (hits.length === 0) {
    lines.push(
      slugFilter
        ? `No artifacts for ${slugFilter}.`
        : "No stage artifacts on this machine."
    );
    lines.push(
      "Stage outputs stay in agents/<stage>/outputs/<slug>/ and are gitignored. This command reads whatever checkout it is run in, including other git worktrees of the same repo."
    );
    return lines.join("\n");
  }

  for (const hit of hits) {
    lines.push(hit.slug);
    lines.push(`  ${hit.root}`);
    const present = new Set(hit.rows.map((row) => row.stage));
    for (const stage of STAGES) {
      const stageRows = hit.rows.filter((row) => row.stage === stage.id);
      if (stageRows.length === 0) {
        lines.push(`  ${stage.id}  (none)`);
        continue;
      }
      for (const row of stageRows) {
        lines.push(
          `  ${stage.id}  ${row.file}  ${row.status}  questions: ${row.questions}`
        );
        lines.push(`    ${row.abs}`);
      }
    }
    if (present.size === 0) {
      lines.push("  (no stage files)");
    }
    lines.push("");
  }
  return lines.join("\n").trimEnd();
}

function main() {
  const reason = cloudAgentReason(process.env, process.cwd());
  if (reason) {
    process.stderr.write(
      `SDLC commands run in the local checkout. This session is a cloud agent (${reason}). Run yarn sdlc-status in the local IDE.\n`
    );
    process.exit(2);
  }
  const slug = process.argv[2];
  const roots = discoverRoots(process.cwd());
  process.stdout.write(`${renderReport(roots, slug)}\n`);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
