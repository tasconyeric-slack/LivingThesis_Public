# Living Thesis · Research Edition

## 当前设计规范

OC Macro Design 是当前开发规范。以 [style.css](../../hosted/public/assets/style.css) 为实现依据，参考 2026-12-17 FOMC 设计包校正后的语义变量与 [CC Macro #81](https://github.com/tasconyeric-slack/CC-Macro-Analysis-OS-public/pull/81) 的 [research-desk.css](https://github.com/tasconyeric-slack/CC-Macro-Analysis-OS-public/blob/12ae867e50a854ca3a7ba429914b9262d38a5857/site/static/research-desk.css)。

- 页面上限 1280px，桌面边距 36px，工作区栏间距 24px。窄屏将侧栏收进菜单，内容按阅读顺序堆叠。
- 白底、浅灰功能区、墨色文字、细分隔线。共享色值和字体在 CSS 开头定义。深色仅保留基础变量。使用 Georgia 与宋体显示研究标题，Manrope 与系统无衬线用于操作和正文，IBM Plex Mono 用于数字和日期。
- 当前页用墨色指示线，语言选择和主按钮用墨底白字，链接用蓝色。表格与记录逐行分隔。支持、削弱、矛盾、待决由文字和独立信号色表达，不沿用市场或政策配色。
- 研究判断与来源时点并排。证据审阅并列变化和受影响假设，保留原文、当前版本、待确认提案和人工决策。历史回放先显示更正与筛选计数，再列运行信息和文档。窄容器内审阅改为单列。

## 版本决策

Portfolio Design 为固定历史基线。分支 `baseline/portfolio-design` 和标签 `portfolio-design-v1` 指向 `bd16e92820321ae9240572d6613464ba56345b76`。[旧版 Preview](https://living-investment-thesis-agent-e2ksr0o7b-tasconyeric-slack.vercel.app/) 对应 PR #1 合并前同树提交 `7ce90e4`。

新版本获批合并后，main 只维护 Research Edition。优先推进研究内容与深度、数据可视化及金融 Agent 能力，待产品成熟后再评估设计方向。需要恢复旧样式时，用 `git diff portfolio-design-v1 HEAD -- hosted/public docs/design` 比较差异，选择性移植变量、布局和展示组件并验证双语流程，保留后续研究与业务改进。

## 历史存档

以下旧规范、同目录两份旧设计指南与 tokens.css 仅供历史对照。

---

# Living Thesis Design System — Intellectual Minimalism (Institutional Research Workspace)

**Version:** 1.0 (2026-12-16)  
**Positioning:** Intellectual Minimalism — Institutional Research Workspace  
**Design References:** Linear (high-density workspace navigation & state clarity) × Git Diff (incremental delta, before/after comparison & version lineage) × AQR (institutional research rigor) × Koyfin (multi-panel quantitative & object hierarchy)  
**Family Ecosystem:** Shared visual foundation with [byliyz.com](https://www.byliyz.com/) and [CC Macro](https://ccmacro.byliyz.com/)

---

## 0. Product Strategy Alignment (`docs/PRODUCT_STRATEGY.md` §24 & §18.2)

- **Phase / Gate Advanced:** Advances **Phase A (`G-A`) & Phase B (`G-B`)** usability and clarity goals in `docs/PRODUCT_STRATEGY.md` (§11 Overview / Change Inbox / Evidence & Decision / History, §12.1 Three Public Entrypoints) without altering frozen backend/schema infrastructure (§18.1, Decision D-09).
- **Prioritization Rule (§18.2) Answers:**
  1. *Does it make `Standing Thesis → Event → Delta → Human Decision` markedly better?* **Yes** — elevates *What Changed*, affected vs. untouched assumptions, verbatim grounding, and the human approval gate into the primary visual hierarchy.
  2. *Does it improve relevance comprehension, selective research visibility, or decision quality?* **Yes** — makes bounded research scope (`1 of 4 drivers · 2 of 6 questions`), Stage 0/1/2 funnels, monitoring gaps, and `Standing ≠ AI Proposal` immediately legible within 30 seconds (§11.3).
  3. *Does it produce user-verifiable outcomes on real public artifacts?* **Yes** — clarifies the epistemic boundary across the Owner-approved NVIDIA Baseline, Recorded Historical Replay, Historical T0 Scenario, and Synthetic Demo.
  4. *Does it address observed product problems rather than speculative scale?* **Yes** — eliminates generic AI-dashboard/editorial-card clutter and visual ambiguity observed in cross-site review while introducing zero new backend infrastructure.
  5. *Infrastructure justification:* **N/A** — pure frontend presentation and interaction-clarity upgrade; zero schema, API, prompt, or dependency expansion.

---

## 1. Design Authority Order

When making visual, layout, or component decisions in this repository, apply the following strict precedence order:

1. **This document (`docs/design/README.md`)** — Living Thesis product-specific workspace, ledger, diff, and decision interface rules.
2. **[`RESEARCH_APP_DESIGN_GUIDE.md`](RESEARCH_APP_DESIGN_GUIDE.md)** — Research application overrides (compact density, immediate state transitions, semantic signal discipline).
3. **[`PORTFOLIO_DESIGN_GUIDE.md`](PORTFOLIO_DESIGN_GUIDE.md)** — Shared Intellectual Minimalism palette, typography families, CJK rules, and restraint principles.
4. **Product & Domain Contracts (`docs/PRODUCT_STRATEGY.md` & `hosted/tests/`)** — Authoritative data semantics, provenance hashes, authentication/RLS isolation, CSP (`default-src 'self'`), and human-only thesis mutation rules. Visual design never overrides domain rules.

---

## 2. Core Design Principle

> **Evidence and decisions are the interface.**

Living Thesis is not a chat assistant, stock recommender, or decorative AI dashboard. Every screen serves the explicit belief-maintenance loop:

`Standing Thesis` → `Drivers, Falsifiers & Watch Items (with explicit Monitoring Gaps)` → `Primary-Source Evidence` → `Bounded Assessment & Proposed Delta` → `Explicit Human Decision` → `Auditable Version & Run History`

- **No ornamental chrome:** Do not add marketing hero illustrations, floating particles, glowing gradients, decorative pill clouds, or simulated progress percentages.
- **No fabricated data:** Only render states, diffs, timestamps, hashes, and scope counters present in actual workspace, baseline, check, or replay artifacts.

---

## 3. Tokens, Color & Epistemic Semantics

Canonical CSS variables live in [`tokens.css`](tokens.css) and at the top of `hosted/public/assets/style.css`. Legacy variable aliases (`--white`, `--green`, `--light`, `--amber`, `--amber-bg`) map cleanly onto canonical tokens so no conflicting palette values remain active.

| Token | Value | Role in Living Thesis |
|---|---|---|
| `--paper` | `#f6f4ef` | Primary workspace canvas (low-glare warm paper for extended reading) |
| `--surface` | `#fdfcf9` | Active workspace ledgers, inspector panes, thesis dossiers, dialogs |
| `--surface-soft` | `#eeeae2` | Table/ledger headers, subtle metadata strips, untouched secondary blocks |
| `--ink` | `#1c2328` | Primary prose, headings, key numbers, 1.5px structural rules |
| `--muted` | `#535d65` | Secondary metadata, labels, timestamps, untouched driver descriptions (never use opacity dilution) |
| `--accent` | `#295d78` | Primary action CTA, active tab/rail indicator, selected row `2px` bar, links |
| `--accent-strong` | `#1e4a61` | Button/link hover & pressed state |
| `--accent-wash` | `#ecf0ef` | Active row selection wash, hover highlight, subtle bounded-research stage |
| `--line` / `--line-strong` | `#dcd8ce` / `#c3c9c8` | `1px` hairline ledger dividers and container borders |
| `--control-line` | `#7b858a` | Secondary buttons, form inputs, radio/segmented controls |
| `--panel` | `#1a2a33` | Selective dark header/provenance bar (never expanded into full-page dark mode) |
| `--signal-pos` / `-wash` | `#1f5c45` / `#e8f2ee` | `Support` relation, verified SEC EDGAR server acquisition, Owner-approved receipt, clean reaffirmation |
| `--signal-warn` / `-wash` | `#8a6116` / `#f7f0df` | `Weaken` relation, monitoring gap, pending human decision, synthetic/T0 scenario disclosure, unverified manual source |
| `--signal-neg` / `-wash` | `#9e352b` / `#f7e9e7` | `Contradict` relation, validation failure, conflict/error alert |
| `--signal-neutral` / `-wash` | `#535d65` / `#eeeae2` | `No new evidence`, `Unresolved`, `Driver context only`, `Irrelevant`, `Superseded` |

**Semantic rules:**
1. Every status indicator MUST carry explicit text; color is always supplementary.
2. Never equate lack of new evidence or a monitoring gap with falsification (`--signal-neg`).
3. In Before/After thesis statement comparisons, do not style removed/added text as bearish red vs. bullish green market signals; frame them structurally (`Current Standing vN` vs. `Proposed Revision · Not Applied`).

---

## 4. Typography, CJK & Quantitative Alignment

Self-hosted Latin WOFF2 subsets (`Bricolage Grotesque Variable`, `Manrope Variable`, `IBM Plex Mono`) are served locally from `/assets/fonts/` under `default-src 'self'` CSP, paired with system CJK fonts (`PingFang SC`, `Noto Sans SC`, `Microsoft YaHei`).

| Role | Font Family | Scale | Weight / Line Height | Usage |
|---|---|---|---|---|
| Top Bar | `--font-body` / `--font-display` | `54px` height | `600` | Compact institutional masthead, brand monogram, language/account controls |
| Workspace Main Title | `--font-display` | `26–32px` | `640` / `1.15` (`1.22` in `:lang(zh)`) | Ticker / Standing Thesis title, Replay title, Research Index title |
| Section Heading | `--font-display` | `18–22px` | `620` / `1.22` | Key Drivers, Monitorability Map, What Changed, History |
| Subheading / Row Title | `--font-body` | `15–16px` | `650` / `1.4` | Driver row title, Evidence item title, Filing form & accession |
| Body & Controls | `--font-body` | `14–15.5px` | `400–500` / `1.62` (`1.72` in `:lang(zh)`) | Thesis statement (`~66ch` measure), reasoning, quotes, form controls |
| Structured Mono Metadata | `--font-mono` | `12–13px` | `500` / `1.5` | IDs (`D1`–`D5`, `D1.F1`, `W1.1`), versions (`v1 → v2`), dates, EDGAR accessions, SHA-256 hashes, funnel metrics (`tabular-nums`) |

**Chinese (`:lang(zh)`) typography rules:**
- `letter-spacing: 0` and `text-transform: none` across all headings, labels, eyebrows, and badges so mixed terms (`NVIDIA`, `SEC`, `EDGAR`, `XBRL`, `D1.F1`, `W3.1`) retain exact casing.

---

## 5. Workspace Architecture & Component Specifications

### 5.1 Workspace Shell & Three-Zone Desktop Organization
- **Top Bar (`52–56px`)**: Compact single-row bar with geometric `LT` mark, `Living Thesis` title, `Add Thesis` action, optional account control, and `中文 / EN` segmented switch.
- **Left Research Navigation Rail (Desktop `>= 1080px` inside workspace/baseline/replay views)**: Compact index rail providing 1-click navigation between Research Index (`My Theses`), `Public Baseline (NVDA)`, `Historical Replay (SEC)`, `Synthetic Demo`, active session/account workspaces, and current-page section anchors. Degrades cleanly on tablet/mobile (`768px` / `390px`) without horizontal overflow or duplicated mobile chrome.
- **Center Research Workspace**: Primary thesis statement, What Changed status bar, Hairline Ledgers (`Key Drivers`, `Monitorability Map`), Check for Updates funnel, or Replay event records.
- **Right Context / Evidence Inspector**: Sticky desktop side column (`overview-aside` / inspector pane) surfacing `Latest Change` & pending review trigger, `Last Human Decision`, `Thesis Falsifiers`, `What to Watch`, and selected driver/evidence details. Stacks naturally below primary content on `< 960px`.

### 5.2 Thesis Overview
- Compact institutional header with explicit artifact classification (`Owner-approved baseline`, `Saved to your account`, `Saved in this browser session`, or `Synthetic NVIDIA demo`).
- Direct presentation of the `Standing Thesis` text on `--surface` with a crisp left accent rule, explicit version pill (`Standing v1`), cutoff/reconciliation timestamps in `--font-mono`, and separate non-advice notice (`data-notice="NOT_ADVICE"`).

### 5.3 Drivers, Falsifiers & Monitorability — Hairline Ledger
- Replace thick, shadowed standalone cards with structured **Hairline Ledger** rows (`1px solid var(--line)`, `--surface` container, `10px` outer radius).
- Each Driver row aligns: Mono ID (`D1` / `01`), Title & Status Pill (`Support` / `Weaken` / `Contradict` / `No new evidence`), Core Assumptionprose, structured `Falsifiers` & `Watch Items` sub-rows, and explicit `Monitoring gap` indicators.
- Affected drivers carry elevated visual contrast (`2px` inset left bar + semantic status badge); untouched drivers remain calm to reinforce **selective re-evaluation**.
- Interactive driver focus in workspace overview highlights the active row (`--accent` `2px` bar + `--accent-wash`) without mutating domain state.

### 5.4 Evidence, "What Changed" Delta & Human Decision
- **Epistemic Layering:** Clearly separate:
  1. **Primary Source / Verbatim Quote** (filing accession / manual source label, date, SHA-256 or unverified warning, verbatim `<blockquote>`).
  2. **Deterministic Scope & Model Assessment** (bounded research counter e.g. `1 of 4 drivers · 2 of 6 research questions`, affected driver reasoning, counter-reading, uncertainties).
  3. **Git-Diff Suggested Revision (`Before / After`)** (`Standing v1` current baseline vs. `Proposal · not applied` side-by-side on desktop / stacked diff rows on mobile).
  4. **Human Decision Gate** (`Accept`, `Edit`, `Reject`, `Keep unresolved` radio options with `4px` control geometry, explicit `Standing vN remains active until you explicitly apply a decision` gate notice, and single dominant `Apply human decision →` primary button).

### 5.5 Historical Replay, Check for Updates & Decision History
- **5-Stage Relevance Cascade Funnel**: Aligned mono numerical strip (`tabular-nums`) showing deterministic Stage 0 filtering through Stage 1/2 selective research to final proposals.
- **Audit Log / Commit Timeline**: Chronological ledger with mono timestamps, version transitions (`v1 → v2` or `Standing v1 retained`), immutable Run Record hashes, and clear distinction between `Owner-approved baseline`, `Recorded Historical Replay`, `Historical T0 Scenario (NOT THE OWNER'S THESIS)`, and `Synthetic Demo`.

---

## 6. Geometry, Motion & Accessibility

- **Radii:** `4px` (`--radius-sm`) for buttons, inputs, pills, tabs, segmented switches; `10px` (`--radius-md`) for bounded ledger containers and panels; `16px` (`--radius-lg`) only for top-level modal/action stages if needed.
- **Motion:** Tool-grade immediacy. Zero scroll-reveal hiding, zero card hover levitation (`translateY(-1px)` removed), zero infinite animations or decorative gradients. Control state transitions use `120–180ms` (`--ease-out`) and honor `@media (prefers-reduced-motion: reduce)`.
- **Accessibility & Responsive QA:** Visible `2px solid var(--accent)` focus rings (`outline-offset: 2px`), keyboard-navigable ARIA tabs and disclosure `<details>`, `>= 40–44px` interactive tap targets, and zero horizontal overflow across `390px`, `768px`, and `1440px` in both English and Chinese.


## Portrait reading and interaction

At 760px and below, Research navigation starts collapsed. Keep the standing thesis and pending decision in the first screen where possible. Use 42px or taller primary controls, 16px form text, and full-width decision submission. Stack the current statement above the proposed revision. At 920px and below, keep original evidence and assessments in native disclosures inside each record. Avoid a second scrolling inspector on these screens.

Check both languages at 320, 360, 390 and 430 CSS pixels, including long source text, the SEC replay, and edited decisions. Confirm that opening a decision brings its heading below the sticky header and that the original research statement remains available.
