# Stage gates

A stage proceeds only after both of these are true:

1. The human says **proceed**.
2. Every open question for that workstream slug has a response.

A response is the signal that the question was read and not ignored. A real answer counts. So does uncertainty, in whatever words the human used. `idk yet` is only an example of that signal, not a required phrase and not a status to check for. A blank does not count. Silence, or a **proceed** that never touches the question, means the question was ignored.

## Where questions live

Each required artifact has an `## Open questions` section:

| Stage          | Artifact                                                   |
| -------------- | ---------------------------------------------------------- |
| `01_define`    | `brief.md`                                                 |
| `02_design`    | `contract.md`, `test-plan.md`                              |
| `03_implement` | `change-log.md`, and `deviations.md` when that file exists |
| `04_verify`    | `verify-report.md`                                         |

Write one of these:

```markdown
## Open questions

None.
```

```markdown
## Open questions

- Q: Will a refresh clear the skip?
  - Response: idk yet
```

`None.` means that artifact has no open questions. Each question has a `Response:` line. The text after `Response:` is whatever the human replied. In the example, `idk yet` only signals that the question was read and the answer is still unknown. Record the human’s words. Do not require those words, and do not write them unless the human said them.

Questions left in `notes.md` stay scratch. Copy any still-open question into `brief.md` with a response before the define gate.

Record only a response the human gave.

## When to check

- Finishing a stage: check that stage’s required artifacts. Present each question with its response in the gate summary. A missing section, a question with no `Response:` line, or an empty `Response:` fails the checklist. Ask for the response and wait. **proceed** applies after those responses are already written.
- Opening the next stage: read every earlier required artifact for the same slug. A missing section or a question without a response keeps the work in the earlier stage. Ask for the response, then stop.

The next stage may start while a recorded response is still uncertain. That response already shows the question was read.
