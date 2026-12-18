import { acquisitionNote, checkAssessmentExtras, checkHistory } from "./check-view.js";

const tone = (relation) => ({ support: "pos", weaken: "warn", contradict: "neg" })[relation] || "";

function driverTitle(a, impact) {
  return a.baseStanding.drivers.find(d => d.driver_id === impact.driver_id)?.title || impact.driver_id;
}

export function renderAssessmentDetails(item, a, ctx) {
  const { tr, e, list, pill, relationKey, language } = ctx;
  const record = item.evidence.find((r) => r.id === a.evidenceId),
    p = a.payload;
  const change = p.proposed_change;
  const current = a.baseStanding.version === item.standing.version &&
    a.baseStanding.statement === item.standing.statement;
  const sourceLabel = record?.acquisition ? "PRIMARY SOURCE · OBJECTIVE EVIDENCE"
    : item.mode === "demo" ? "Synthetic · no live data" : "Source not independently verified";
  return `<div class="assessment-summary">
    <div class="review-columns"><div class="review-change">
    <span class="epistemic-tag">${tr("MODEL ANALYSIS · BOUNDED PROPOSAL")}</span>
    <div class="card-top"><h2>${tr("What Changed")}</h2>${pill(relationKey[p.relation] || "Unresolved", tone(p.relation))}</div>
    <p>${e(p.reasoning)}</p>${list(p.what_changed)}
    ${item.mode === "demo" ? `<div class="bounded-research"><h3>${tr("Bounded affected research")}</h3><p>${p.relevant ? tr("1 of 4 drivers · 2 of 6 research questions revisited. Other research retained.") : tr("0 drivers · 0 research questions · 0 provider or model calls.")}</p><details><summary>${tr("Technical Details")}</summary><p>${tr("Recorded walkthrough; exact quote matching does not check semantic entailment.")}</p></details></div>` : ""}
    </div><div class="review-impacts">
    <h3>${tr("Affected Drivers")}</h3>
    ${p.driver_impacts.length ? p.driver_impacts.map(impact => `<article class="impact-item">
      <div class="card-top"><h4>${e(driverTitle(a, impact))}</h4>${pill(relationKey[impact.relation] || "Unresolved", tone(impact.relation))}</div>
      <p>${e(impact.reasoning)}</p>
      <span class="epistemic-tag">${tr(sourceLabel)}</span>
      <blockquote class="preserve-text">${e(impact.exact_quote)}</blockquote>
      ${record?.acquisition ? "" : `<small>${e(record?.content.source)}</small>`}
    </article>`).join("") : `<p>${tr(item.mode === "demo" ? "No affected driver. Zero research work." : "No directional driver impact established.")}</p>`}
    </div></div>
    ${acquisitionNote(record, language)}${checkAssessmentExtras(a, language)}
    <h3>${tr("Suggested Revision")}</h3>
    ${change.action === "revise" ? `<span class="epistemic-tag">${tr("THESIS STATEMENT DIFF")}</span>
      <div class="diff-grid">
        <div class="revision-before"><span>${tr("Standing v{version}", { version: a.baseStanding.version })}${current ? " · " + tr("CURRENT ACTIVE") : ""}</span><p class="preserve-text">${e(a.baseStanding.statement)}</p></div>
        <div class="revision-after"><span>${tr(a.status === "pending" ? "Proposal · not applied" : "Original proposal")}</span><p class="preserve-text">${e(change.revised_statement)}</p></div>
      </div>` : `<p>${tr("No thesis revision is proposed.")}</p>`}
    <p>${e(change.reason)}</p><h3>${tr("What to Watch next")}</h3>${list(p.what_to_watch)}
  </div>`;
}

export function renderEvidenceList(item, ctx) {
  const { tr, e, pill, button, statusKey, relationKey, language, busy, blocked, durable } = ctx;
  const heading = `<h2>${tr("Evidence")}</h2><p class="field-note">${tr("Manual sources are not independently verified. Exact quotes remain in the original source language.")}</p>`;
  if (!item.evidence.length) return `<section class="evidence-history">${heading}
    <div class="empty-workspace"><p>${tr("No evidence in this session yet.")}</p>${button("Add Evidence / Analyze Update", "new-evidence", "primary", !!busy || blocked(item))}</div></section>`;

  const selected = item.evidence.find(r => r.id === ctx.selectedEvidenceId) || item.evidence.at(-1);
  let inspector;
  const rows = item.evidence.slice().reverse().map(r => {
    const a = item.assessments.find(x => x.id === r.assessmentId);
    const active = r === selected;
    const meta = `<p class="field-note"><time>${e(r.content.event_date)}</time> · ${e(r.content.source)}</p>`;
    const provenance = r.acquisition ? acquisitionNote(r, language) :
      r.synthetic || item.mode === "demo" ? pill("Synthetic · no live data") : pill("Source not independently verified", "amber");
    const source = `<p class="preserve-text">${e(r.content.source_text)}</p>`;
    const assessment = a ? renderAssessmentDetails(item, a, ctx) : "";
    if (active) inspector = `<aside class="evidence-inspector" id="evidence-inspector" aria-labelledby="inspector-heading">
      <div class="inspector-header"><span id="inspector-heading">${tr("EVIDENCE INSPECTOR")}</span></div>
      <div class="inspector-body" tabindex="0"><h3>${e(r.content.information)}</h3>${meta}
        ${a && r.acquisition ? "" : provenance}
        <h4>${tr("Original source text")}</h4>${source}
        ${assessment || `<p>${tr("Not assessed yet.")}</p>`}
      </div></aside>`;
    return `<article class="evidence-record" data-selected="${active}">
      <div class="card-top"><h3>${e(r.content.information)}</h3>${pill(statusKey[r.status] || "Awaiting assessment")}</div>
      ${meta}${provenance}
      <p>${a ? `${tr("Affected Drivers")}: ${e(a.payload.driver_impacts.map(impact => driverTitle(a, impact)).join(" · ")) || tr("None")} · ${pill(relationKey[a.payload.relation] || "Unresolved", tone(a.payload.relation))}` : tr("Not assessed yet.")}</p>
      ${button(active ? "Inspecting" : "Inspect evidence", "select-evidence", "secondary", false, `data-id="${e(r.id)}" aria-pressed="${active}" aria-controls="evidence-inspector"`)}
      <details><summary>${tr("Original source text")}</summary>${source}</details>
      ${a ? `<details><summary>${tr("View assessment")}</summary>${assessment}</details>` : ""}
      ${durable(item) && a?.importedOriginalStatus === "pending" ? `<p class="field-note">${tr("Imported assessments are historical. Analyze their evidence again before deciding.")}</p>${button("Analyze this evidence again", "reassess-record", "secondary", !!busy || blocked(item), `data-id="${e(r.id)}"`)}` : ""}
    </article>`;
  }).join("");
  return `<section class="evidence-history">${heading}<div class="evidence-split"><div class="evidence-ledger">${rows}</div>${inspector}</div></section>`;
}

export function renderHistory(item, ctx) {
  const { tr, e, time, decisionKey, durable, runDetails, language, button } = ctx;
  return `<section class="history-ledger"><h2>${tr("History")}</h2><p class="field-note">${tr(durable(item) ? "Saved thesis evolution and human decisions." : "Thesis evolution and human decisions in this browser session.")}</p><ol class="timeline">${item.history
    .slice()
    .reverse()
    .map(
      (h) =>
        `<li><time class="field-note tabular">${time(h.time)}</time>${h.type === "created" ? `<h3><span class="pill">${tr("Standing v{version} created", { version: h.version })}</span></h3>` : h.type === "assessed" ? `<h3><span class="pill accent">${tr("Evidence assessed")}</span></h3><p>${e(item.evidence.find((r) => r.id === h.evidenceId)?.content.information)}</p>` : h.type === "decision" ? `<h3><span class="pill">${tr("Human decision")}</span> · ${tr(decisionKey[h.action])}</h3><p>${h.changed ? `v${h.fromVersion} → v${h.version}` : tr("Standing v{version} retained", { version: h.version })}</p>` : `<h3>${tr("Earlier session history")}</h3>${(h.records || []).map((r) => `<p>${tr(decisionKey[r.decision] || "Decision recorded")} · v${e(r.version)} · ${e(r.title)}</p>`).join("")}<p>${tr("Earlier source details and timestamps may be unavailable.")}</p>`}</li>`,
    )
    .join(
      "",
    )}</ol><details class="versions-drawer"><summary>${tr("Thesis versions")}</summary>${item.versions.map((v) => `<article class="version-record"><h3>${tr("Standing v{version}", { version: v.standing.version })}</h3><p class="preserve-text">${e(v.standing.statement)}</p></article>`).join("")}</details></section>${durable(item) ? checkHistory(item, runDetails, { language, button }) : ""}`;
}

export function renderEvidenceAction(item, ctx) {
  const { tr, e, button, alert, localDate, busy, blocked } = ctx;
  const draft = item.draft.evidence || {};
  return `<section class="work-card action-panel" aria-labelledby="evidence-heading"><div class="card-top"><h2 id="evidence-heading">${tr("Add Evidence / Analyze Update")}</h2>${button("Close", "close-action", "quiet")}</div>${item.mode === "demo" ? `<div class="scenario-cards">${button("Office furniture update", "inject-irrelevant", "scenario", !!busy)}${button("Rubin timetable delayed", "inject-rubin", "scenario featured", !!busy)}</div>` : `<p>${tr("Paste dated evidence and its original source excerpt. Your summary is not a verified fact.")}</p><form id="evidence-form"><fieldset ${busy || blocked(item) ? "disabled" : ""}><label for="event-date">${tr("Evidence date")}</label><input id="event-date" name="event_date" type="date" value="${e(draft.event_date || localDate())}" required><label for="information">${tr("Your summary")}</label><textarea id="information" name="information" minlength="3" maxlength="3000" rows="2" required>${e(draft.information)}</textarea><label for="source">${tr("Source label")}</label><input id="source" name="source" minlength="3" maxlength="500" value="${e(draft.source)}" required><label for="source-text">${tr("Original source text")}</label><textarea id="source-text" name="source_text" minlength="10" maxlength="12000" rows="5" required>${e(draft.source_text)}</textarea><p class="field-note">${tr("Source not independently verified")}</p><button class="primary">${tr(busy ? "Analyzing evidence…" : "Analyze Update →")}</button></fieldset></form>`}${alert(item.error)}${busy?.workspaceId === item.id ? `<p role="status" class="loading">${tr("Analyzing evidence…")}</p>` : ""}</section>`;
}

export function renderReviewAction(item, a, stale, ctx) {
  const { tr, e, button, alert, decisionKey, busy, blocked } = ctx;
  if (!a) return "";
  const revision = a.payload.proposed_change.action === "revise",
    selected = item.draft.decision;
  return `<section class="work-card action-panel" aria-labelledby="assessment-heading"><div class="card-top"><h2 id="assessment-heading">${tr("Review evidence and decide")}</h2>${button("Close", "close-action", "quiet")}</div>${renderAssessmentDetails(item, a, ctx)}${alert(item.error || (stale ? "stale_assessment" : ""))}${
    stale
      ? button("Analyze this evidence again", "reassess", "primary", !!busy)
      : `<div class="decision-gate-box"><span class="epistemic-tag">${tr("HUMAN DECISION · AUTHORITATIVE GATE")}</span><fieldset class="decision-options" ${busy ? "disabled" : ""}><legend>${tr("How do you want to respond?")}</legend>${Object.entries(
          decisionKey,
        )
          .map(
            ([action, key]) =>
              `<label class="decision-option ${selected === action ? "selected" : ""}"><input type="radio" name="decision" value="${action}" ${selected === action ? "checked" : ""} ${!revision && ["accept", "edit"].includes(action) ? "disabled" : ""}><span><strong>${tr(key)}</strong><small>${tr({ accept: "Apply the suggested thesis text.", edit: "Write your own revision.", reject: "Retain your thesis and dismiss this suggestion.", keep_unresolved: "Retain your thesis; keep the evidence as an open question." }[action])}</small></span></label>`,
          )
          .join(
            "",
          )}</fieldset>${selected === "edit" ? `<label for="edited-statement">${tr("Your revised thesis")}</label><textarea id="edited-statement" minlength="10" maxlength="2000" rows="3" ${busy ? "disabled" : ""}>${e(item.draft.editedStatement ?? a.payload.proposed_change.revised_statement)}</textarea>` : ""}<div class="human-gate"><span>✓</span><p>${tr("Standing v{version} remains active until you explicitly apply a decision.", { version: item.standing.version })}</p></div>${button(busy?.route === "decision" ? "Applying…" : "Apply human decision →", "apply", "primary", !selected || !!busy || blocked(item))}</div>`
  }</section>`;
}
