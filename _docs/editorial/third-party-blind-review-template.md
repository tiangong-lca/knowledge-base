---
title: Context-Isolated Third-Party Desktop App Blind-Review Templates
docType: guideline
scope: repo
status: active
owner: knowledge-base
language: en
related:
  - ../editorial-protocol.md
  - 2026-12-02-deepening-and-expansion-programme.md
---

# Context-Isolated Third-Party Desktop App Blind-Review Templates

These neutral prompt templates govern blind reviews executed via locally installed **`DeepSeek Harness.app` (`DeepSeek V4.1 Flash Max`, full access)** and **`ChatGPT.app` (Codex mode, `GPT-6.2 Astra High`, full access)** operating over the active book worktree (`<book-worktree>`, currently `/Users/davidli/projects/knowledge-base-chinese-lcia-merged`).

## Mandatory Isolation & Freeze Rules Before Sending Any Template

1. **Freeze the working tree during active reviews.** The primary agent MUST NOT edit, format, stage, or commit any file inside `<book-worktree>` while any third-party App review is in flight.
2. **Fresh blank session per review.** Start a brand-new chat/thread (`新建会话` / `New chat`) in the target App and verify the workspace binding (`<book-worktree>`), full-access toggle, and required model tier before dispatching the prompt. Never reuse an authoring or prior-unit conversation.
3. **Strict scope & non-leakage boundary.**
   - Populate ONLY objective target paths and path-scoped diffs (`git diff <BASE_SHA> -- <EXPLICIT_PATHS>`). **Never** instruct a reviewer to run an unscoped `git diff <BASE_SHA>...HEAD`.
   - **Never** write `_docs/editorial/review-evidence/<unit>/review-summary.json` until ALL independent blind reviews for that unit have finished, and explicitly forbid the reviewer from opening `_docs/editorial/review-evidence/**`, `_docs/editorial/en/**` (meaning-card authoring drafts), or scratch notes.
   - **Never** paste the primary agent's chain-of-thought, self-justifications, or findings from any other reviewer.
4. **Separate rendered public prose from canonical source records.** Because `.mdx` sources legitimately embed `<Claim id="cl-..." />` and `<Prose ids="..." />` tags, supply **rendered HTML / extracted reader text** (generated via `pnpm build` + `node scripts/reader-extract-text.mjs` into `out/`) for continuous reader & Clean Public Delivery checks (`0` internal IDs in rendered output), and supply `.mdx` + `knowledge/catalog.json` + `knowledge/editions/en/claims.json` separately for source/premise/evidence audits.
5. **Pre/post SHA-256 read-only verification.** Because desktop App full-access mode is an operational read-only discipline rather than a kernel-enforced filesystem sandbox—and `git status --porcelain` / `git diff --stat` alone cannot detect edits to already-modified or untracked files—capture a full pre-review manifest (`HEAD`, `git status --porcelain=v1 -uall`, and SHA-256 digests of every dirty/untracked file plus every target path) before dispatching and verify an identical post-review manifest immediately after completion.
6. **Independent verification & archival.** Verify every reported finding against primary sources and repository contracts before applying edits. Record verified dispositions (both accepted fixes and evidence-backed rebuttals of false positives) in `_docs/editorial/review-evidence/<unit>/review-summary.json` under `thirdPartyReviews` (`scientificApproval: false`).

---

## Template A: Chinese & Bilingual Logic / Depth Blind Review (`DeepSeek Harness — DeepSeek V4.1 Flash Max`)

```text
【只读盲审指令｜严禁修改仓库文件｜严禁查阅审稿留痕】
你正在以完全独立的第三方学术审稿人身份审阅当前工作目录（<BOOK_WORKTREE>）中的书稿改动。
硬性约束：
- 严格只读：仅允许读取下列明确指定文件与运行路径限定的只读查询，严禁编辑、创建、格式化、暂存或提交任何文件。
- 严格盲审隔离：请勿读取 `_docs/editorial/review-evidence/**`、`_docs/editorial/en/**` 或任何其他审稿人笔记。

审阅靶标（仅限以下路径与限定 diff）：
- 路径限定差异：git diff <BASE_SHA> -- <EXPLICIT_PATHS>
- 渲染后公开正文（用于连续阅读与洁净度核查，此处不得出现任何内部 ID）：<RENDERED_ZH_AND_EN_HTML_OR_EXTRACTED_PATHS>
- 源码与规范目录（仅用于核对论述、前提与证据绑定；MDX 中的 `<Claim id="..."/>` 属合法源码标签，非公开泄露）：<ZH_MDX_PATHS> / <EN_MDX_PATHS> / <JSON_PATHS>
- 已知来源访问边界：<ACCESS_BOUNDARIES>（标为 metadata-only 或 abstract-or-excerpt 的付费标准/期刊不可被正文当作已检阅全文来论证）

请按以下 6 个维度独立挑刺：
1. 论证闭环与概念先后：渲染后正文是否真正回应本章核心问题？是否存在未先定义就提前使用的概念、逻辑跳跃或强行拼接？
2. 证据与边界诚实性：是否存在以偏概全、过度外推、因果混淆，或将未查阅全文的付费标准/二手转述写成一手定论？
3. 数学、单位与符号一致：公式、数值、量纲、正负号与比较方向是否自洽且前后统一？
4. 中英意义层对等：中文版与英文版在命题、数值单位、比较方向、限定条件与语气强弱上是否等价（允许母语级表达差异，拒绝漏译、误译或硬译）？
5. 公开交付洁净度（针对渲染后页面）：是否存在开发过程词、内部 ID、审校元语言、双句号“。。 ”或模板化凑字？
6. 史料与制度准确度：历史年份、机构归属、标准/法规条款及中国/国际政策表述有无硬伤？

请严格按如下格式输出（某级无问题写“无”）：
- Blocking（阻断项，必须修改）：[文件路径:行号/节名] 问题描述 + 确凿依据 + 具体修改建议
- Major（重要建议）：[文件路径:行号/节名] 问题描述 + 改进方向
- Minor（细项打磨）：[文件路径:行号/节名] 问题描述
- Verdict：PASS / CONDITIONAL PASS / NEEDS REVISION
```

---

## Template B: English Academic Quality & International Standards Blind Review (`ChatGPT Codex Mode — GPT-6.2 Astra High`)

```text
[READ-ONLY BLIND REVIEW — DO NOT EDIT FILES — DO NOT READ REVIEW EVIDENCE]
You are acting as a strictly independent third-party LCA domain reviewer and English academic editor inspecting changes in the local repository (<BOOK_WORKTREE>) via ChatGPT Codex mode.
Hard rules:
- Strictly READ-ONLY: inspect only the listed paths and path-scoped read-only git commands; MUST NOT edit, create, format, stage, or commit any file.
- Blind isolation: DO NOT open `_docs/editorial/review-evidence/**`, `_docs/editorial/en/**`, or other reviewers' outputs.

Review targets (path-scoped only):
- Path-scoped diff: git diff <BASE_SHA> -- <EXPLICIT_PATHS>
- Rendered public reader outputs (use these for continuous reading & Clean Public Delivery checks; zero internal IDs may appear here): <RENDERED_EN_AND_ZH_HTML_OR_EXTRACTED_PATHS>
- Canonical source & catalog files (use these for claim/evidence/premise verification; `<Claim id="..."/>` in raw MDX is valid source syntax, not public leakage): <EN_MDX_PATHS> / <ZH_MDX_PATHS> / <JSON_PATHS>
- Declared source-access boundaries: <ACCESS_BOUNDARIES> (sources marked metadata-only or abstract-or-excerpt MUST NOT be cited as inspected full text)

Evaluate independently across 6 dimensions:
1. English academic idiomaticity & readability: Does the rendered English prose read like native scholarly monograph prose rather than literal translation from Chinese? Flag stiff calques, awkward phrasing, or CJK/Chinese punctuation leakage.
2. Meaning-level parity with Chinese: Do EN and ZH convey the exact same propositions, quantities/units, comparison directions, validity conditions, attributions, and epistemic caveats?
3. Methodological & standards precision: Check accuracy of LCIA/LCI concepts, EU/US/ISO/UNEP/GHG Protocol institutional distinctions, and neutrality on unresolved scientific or normative controversies.
4. Epistemic integrity: Catch overclaiming, unverified normative assertions, fabricated precision, or misuse of paywalled/uninspected sources.
5. Structural coherence & Clean Public Delivery: Check section progression, cross-chapter handoffs, and zero internal IDs, dev/process prose, or audit-log leakage in rendered outputs.
6. Numerical/formula consistency (when applicable): Independently check equations, signs, units, and boundary conditions.

Return strictly structured findings:
- Blocking (must fix before merge): (file, line/section) issue + concrete evidence + suggested fix
- Major (strongly recommended): (file, line/section) issue + direction
- Minor (polish): (file, line/section) issue
- Verdict: PASS / CONDITIONAL PASS / NEEDS REVISION
```

---

## Template C: Reproducible Numerical Case & Matrix Audit (Dual App Cross-Check)

```text
[READ-ONLY NUMERICAL AUDIT — DO NOT EDIT FILES — DO NOT READ REVIEW EVIDENCE]
Independently verify the new worked numerical case in <BOOK_WORKTREE> without editing any files or reading `_docs/editorial/review-evidence/**`.

Targets (explicit paths only):
- Case input & publication files: <CASE_JSON_PATHS> (both `*-v1.json` and `*-v1.publication.json`)
- Verification script / tests: <SCRIPT_PATHS>
- Rendered appendix & chapter text (ZH & EN): <RENDERED_PATHS>
- Source MDX & catalog links: <MDX_AND_CATALOG_PATHS>

Check independently:
1. Re-derive every matrix equation (A*s = f, g = B*s, allocation/substitution balances, or dynamic carbon pulse integrals) from first principles and verify exact agreement with published figures and rendered prose claims.
2. Check mass/energy/carbon conservation, sign conventions, units, and boundary conditions.
3. Verify that hypothetical teaching parameters are explicitly disclosed as illustrative assumptions rather than empirical factory/field measurements.
4. Confirm that zero legacy hash-locked case files were altered.

Classify findings as Blocking / Major / Minor with exact file paths, equations, and numbers, followed by Verdict.
```

---

## Template D: Same-Channel Isolated Remediation Verification

Use Template D **only on the originating App/channel** (same App that reported the Blocking item, never cross-feeding Reviewer 1's findings to Reviewer 2), inside a **fresh blank session**, stating **only objective testable pass/fail criteria**; record the outcome explicitly as remediation verification (not a new independent blind review).

```text
[READ-ONLY REMEDIATION VERIFICATION IN FRESH SESSION — DO NOT EDIT FILES]
In this fresh session (remediation verification for the same review channel only), check ONLY whether each objective criterion below now holds in <BOOK_WORKTREE> without introducing regressions. Do not open `_docs/editorial/review-evidence/**` or modify any file.

Files to inspect (explicit paths only): <TARGET_FILES>
Objective testable pass/fail criteria:
<NUMBERED_TESTABLE_CRITERIA>

For each criterion, report PASS or FAIL with exact file:line evidence from disk, plus any new Blocking defect observed, followed by Verdict (PASS / FAIL).
```
