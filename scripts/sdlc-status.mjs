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
 * @param {string} value
 */
function tableCell(value) {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

/**
 * @param {string} status
 */
function displayStatus(status) {
  if (status === "file missing") {
    return "Missing";
  }
  if (status === "no Status line") {
    return "No status";
  }
  return status.charAt(0).toUpperCase() + status.slice(1);
}

/**
 * @param {string} questions
 */
function unansweredCount(questions) {
  const match = questions.match(/^(\d+) answered, (\d+) unanswered$/);
  return match ? Number(match[2]) : 0;
}

/**
 * @param {{ file: string, status: string, questions: string }[]} stageRows
 */
function stageCell(stageRows) {
  if (stageRows.length === 0) {
    return "—";
  }
  const labels = stageRows.map((row) => displayStatus(row.status));
  const unique = [...new Set(labels)];
  let text =
    unique.length === 1
      ? unique[0]
      : stageRows
          .map(
            (row) =>
              `${row.file.replace(/\.md$/, "")} ${displayStatus(row.status)}`
          )
          .join(", ");
  const open = stageRows.reduce(
    (sum, row) => sum + unansweredCount(row.questions),
    0
  );
  if (open > 0) {
    text += ` · ${open} open`;
  }
  const present = stageRows.filter((row) => row.status !== "file missing");
  if (
    present.length > 0 &&
    present.every((row) => row.questions === "section missing")
  ) {
    text += " *";
  }
  return text;
}

/**
 * Short checkout names. A worktree named `<repo>-<slug>` keeps just `<slug>`.
 * @param {string[]} roots
 * @returns {Map<string, string>}
 */
function checkoutLabels(roots) {
  const primary = path.basename(roots[0] ?? "");
  /** @type {Map<string, string>} */
  const shortened = new Map();
  for (const root of roots) {
    const base = path.basename(root);
    const label =
      base !== primary && base.startsWith(`${primary}-`)
        ? base.slice(primary.length + 1)
        : base;
    shortened.set(root, label);
  }
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const label of shortened.values()) {
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  /** @type {Map<string, string>} */
  const labels = new Map();
  for (const root of roots) {
    const short = shortened.get(root) ?? path.basename(root);
    const label =
      (counts.get(short) ?? 0) > 1
        ? `${path.basename(path.dirname(root))}/${path.basename(root)}`
        : short;
    labels.set(root, label);
  }
  return labels;
}

/**
 * @param {string[]} roots
 * @param {string | undefined} slugFilter
 * @returns {{ slug: string, root: string, rows: { stage: string, file: string, abs: string, status: string, questions: string }[] }[]}
 */
function collectHits(roots, slugFilter) {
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
  hits.sort((a, b) => {
    const bySlug = a.slug.localeCompare(b.slug);
    if (bySlug !== 0) {
      return bySlug;
    }
    return roots.indexOf(a.root) - roots.indexOf(b.root);
  });
  return hits;
}

/**
 * @param {string[]} roots
 * @param {string | undefined} slugFilter
 */
export function renderReport(roots, slugFilter) {
  const hits = collectHits(roots, slugFilter);
  if (hits.length === 0) {
    return [
      slugFilter
        ? `No artifacts for ${slugFilter}.`
        : "No stage artifacts on this machine.",
      "",
      "Stage outputs stay in agents/<stage>/outputs/<slug>/ and are gitignored. This command reads every git worktree of the repo.",
    ].join("\n");
  }

  const home = roots[0];
  const labels = checkoutLabels(roots);
  const implementing = new Set(
    hits
      .filter((hit) => hit.root !== home && implementIsOpen(hit.rows))
      .map((hit) => hit.slug)
  );
  const header = ["Slug", ...STAGES.map((stage) => stageLabel(stage.id))];
  const lines = [
    `| ${header.join(" | ")} |`,
    `| ${header.map(() => "---").join(" | ")} |`,
  ];
  let marked = false;
  for (const [slug, group] of groupBySlug(hits)) {
    const inHome = group.some((hit) => hit.root === home);
    const name = inHome
      ? slug
      : `${slug} (${labels.get(group[0].root) ?? group[0].root})`;
    const cells = STAGES.map((stage) => {
      const perCheckout = group.map((hit) => {
        const raw = stageCell(hit.rows.filter((row) => row.stage === stage.id));
        return stage.id === "03_implement" && implementing.has(slug)
          ? implementProgress(raw)
          : raw;
      });
      return mergeCells(perCheckout);
    });
    if (cells.some((cell) => cell.endsWith(" *"))) {
      marked = true;
    }
    lines.push(`| ${[name, ...cells].map(tableCell).join(" | ")} |`);
  }
  if (marked) {
    lines.push("", "\\* Open questions section is missing.");
  }
  if (roots.length > 1) {
    lines.push("", `Home: ${labels.get(home) ?? home}`, "");
  } else {
    lines.push("", "Checkouts", "");
  }
  for (const root of roots) {
    lines.push(`- ${labels.get(root) ?? root}: \`${root}\``);
  }
  return lines.join("\n");
}

/**
 * @param {{ slug: string, root: string, rows: { stage: string, file: string, abs: string, status: string, questions: string }[] }[]} hits
 */
function groupBySlug(hits) {
  /** @type {Map<string, typeof hits>} */
  const groups = new Map();
  for (const hit of hits) {
    const group = groups.get(hit.slug) ?? [];
    group.push(hit);
    groups.set(hit.slug, group);
  }
  return groups;
}

/**
 * One cell per stage. Identical checkouts collapse. A real disagreement stays visible.
 * @param {string[]} cells
 */
function mergeCells(cells) {
  const present = cells.filter((cell) => cell !== "—");
  if (present.length === 0) {
    return "—";
  }
  const unique = [...new Set(present)];
  if (unique.length === 1) {
    return unique[0];
  }
  if (unique.includes("In progress")) {
    return "In progress";
  }
  return unique.join(" · ");
}

/**
 * A worktree with implement files and no real status means that stage is underway.
 * @param {{ stage: string, status: string }[]} rows
 */
function implementIsOpen(rows) {
  const stageRows = rows.filter((row) => row.stage === "03_implement");
  return (
    stageRows.length > 0 &&
    stageRows.every(
      (row) => row.status === "file missing" || row.status === "no Status line"
    )
  );
}

/**
 * @param {string} cell
 */
function implementProgress(cell) {
  const bare = cell.endsWith(" *") ? cell.slice(0, -2) : cell;
  if (bare !== "—" && bare !== "Missing" && bare !== "No status") {
    return cell;
  }
  return cell.endsWith(" *") ? "In progress *" : "In progress";
}

/**
 * @param {string} stageId
 */
function stageLabel(stageId) {
  const name = stageId.replace(/^\d+_/, "").replaceAll("_", " ");
  return name.charAt(0).toUpperCase() + name.slice(1);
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
