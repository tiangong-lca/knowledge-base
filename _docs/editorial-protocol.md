---
docType: contract
scope: repo
status: active
authoritative: true
owner: knowledge-base
language: en
whenToUse:
  - when evidence review, source scope or maintenance policy changes
whenToUpdate:
  - when evidence review, source scope or maintenance policy changes
checkPaths:
  - "content/**"
  - "knowledge/**"
  - "releases/**"
lastReviewedAt: 2026-12-07
lastReviewedCommit: 2954604c0680ca58ee5e4a9614f09de4219af7e1
---

# Editorial and living review protocol

## Concept-led comparative mission

The user's 2026-11-14 clarification makes systematic comparison across LCA
standards, guidance, scholarly methods, data and software central to the book.
Apply [the comparative writing contract](editorial/concept-led-comparison.md)
when selecting evidence, designing chapters and reviewing a claimed comparison.
It owns the reusable question-dependent source-priority and proposition-alignment
procedure. Keep normative applicability, evidence strength, implementation and
empirical validity separate. Preserve legitimate differences and unresolved
questions; institutional prestige or equal citation counts cannot resolve them.
A language-only acceptance does not complete missing comparative research.
The dated [gap analysis](editorial/2026-11-14-mission-gap-analysis.md) records the
diagnosis and proposed pilot at that date. Issue99 subsequently delivered the
bounded pilot; the 2026-11-15 continuation in `book-execution.md` is the current
execution entry point. The design itself is not the scientific acceptance.

## Whole-book editorial priority

The user's 2026-11-06 amendment governs the entire approved objective, including already published prose. Apply `lca-book-goal.md` §§2.7–2.12 and `reader-publication-contract.md`: establish a whole-book argument, preserve all 37 chapters and five supplemental topics through an explicit migration map, prefer one volume organized in parts, and observe the formal title/TOC constraints. Eight research domains and twelve appendix responsibilities remain coverage obligations, not a mandatory physical volume count.

After the pause and bounded amendment, the user explicitly resumed execution on 2026-11-06. That resumption first required the argument, proposed book TOC, alternatives, mapping, risks and counts; the original bounded editorial scope has since been delivered. Do not restart it as a prerequisite to each later paragraph. Reviewed source delivery and pending integration remain separate facts. Use the resulting argument gaps to select further research. Structure changes do not license invented facts or lost scope; later evidence-based additions remain possible with explicit revision records.

Evaluate continuous prose and chapter-to-chapter transitions, not only headings. Source summaries, repeated templates and isolated claim paragraphs must become an actual argument with reader-relevant explanations, counterarguments and conclusions. Preserve scientific qualifications and author/source distinctions. Record source entailment, manuscript coherence, title statistics, content conservation and publication correctness separately; a positive model response is not human editorial or scientific approval.

## Argument, selection and synthesis before further authoring

The user's 2026-11-08 resumption required an initial whole-manuscript argument and selection audit before further prose changes; that historical scope has been delivered. Its per-unit selection rules continue to apply, without requiring a new full-book audit before every local change. Apply `lca-book-goal.md` §2.13 and [the argument and selection decision](editorial/2026-11-08-argument-and-selection.md). The existing centre, eight domains, twelve appendix responsibilities and42-item migration map remain; accessible or faithfully cited material has no automatic claim to main-text space.

Each unit's existing editorial record must establish four things: (1) its question, incoming premises, proposed conditional answer and downstream use before writing; (2) the role, evidence fitness, distinct contribution and destination of candidate material after reading; (3) a synthesis distinguishing common ground, different questions, real empirical/model/value/institutional disagreement and unknowns; (4) closure against the actual final prose, including deletion/repetition checks and a continuous review of each completed part. Record material moves/mergers/corrections by identity, but do not create a new platform or require every unchanged ledger entry to be rewritten.

A source check determines the strength of an admissible assertion, not whether it belongs in this chapter. Preserve strong counterevidence and reader-essential qualifications; allocate space by relevance, evidence and consequences, not source counts or symmetrical treatment of positions. Field-wide consensus needs evidence for its claimed community, period and proposition; agreement among selected sources is narrower. Different purposes or versions need explanation before being called a dispute. Give a reasoned conditional judgment where possible, and identify the missing evidence where it is not.

Conservation protects substantive responsibilities and citation history, not permanent paragraph membership in the main text. Reviewed destinations may include integrated prose, notes, appendices or an independently useful website topic; corrections require historical identity and affected-consumer review. Current validators still bind the accepted edition until an explicitly reviewed disposition and actual target replace that arrangement. Do not delete a guard or refresh an entire baseline merely to accommodate cuts. Current book-source registration does not yet support an arbitrary website-only topic, and the new policy alone does not implement that capability.

On 2026-11-21 (`#192`), per explicit user authorization (option C), the 41-unit pre-checkpoint rollback chain was collapsed into a reviewed, digest-pinned checkpoint (`config/readable-book-checkpoint.json`, commit `fff371413af1436a9e7802831c349a583bfa41b6`, state digest `4ca4fcd1...`), and declarative claim retirement was added (`scripts/reader-revisions.mjs`, `config/revisions/`). This checkpoint is a verifiable collapse, not a baseline refresh to hide changes: all 41 historical units, their review evidence and the `/changes/` ledger remain intact and independently re-verifiable against the checkpoint snapshot via `node scripts/verify-checkpoint-history.mjs` (enforced in CI), while every post-checkpoint change—including claim modifications, additions and retirements—must be explicitly declared in `config/revisions/` so inverse application reproduces the exact checkpoint state digest. Retired claims must either retarget their historical note anchors to a successor claim note or emit an explicit chapter notice, and are surfaced on `/changes/`. See [the post-checkpoint revisions runbook](runbooks/post-checkpoint-revisions.md).

Stop this round of retrieval when the declared question has a defensible answer or a precisely bounded unresolved state, major alternatives and counterevidence have dispositions, and further acquisition would only repeat examples. Record the stop reason and reopening trigger without claiming exhaustive coverage. At chapter end state what has been learned and can be used, not just what cannot be inferred. Part-level and whole-book coherence remain separate from local source/reader acceptance.

## Market-response source and argument checks

The market-response unit reconstructs the original 1999 procedure, its contemporary critique and concession, and the explicit 2004 procedural lineage without inferring influence from chronology. PSI average-mix arithmetic and its dissenting method positions are distinct from the synthetic response example. Reviews check exclusive direct-process conditions, actual supply versus capacity availability, equal extra service across response scenarios, loss-inclusive denominators and material-response stipulations. Source joins, positive activities, reader meaning and rendered publication receive separate checks. Restricted originals and actual query/exclusion logs remain outside reader pages; gaps never become source facts.

## Historical pilot scope and evidence frame

The initial 2026-11-03 publication started with four bounded topics: flow/exchange/waste conventions; functional unit/reference flow in ILCD Format 1.1; ecoinvent system model overview; characterization coverage in openLCA. The history chapter is a research agenda with two source-bound software/database version nodes. The initial source frame is eight public official HTML documents, accessed 2026-11-03, selected for explanatory pilot value rather than a systematic literature search. No global recall or completeness estimate is claimed.

That initial source set was not a systematic review. All eight URLs were inspected at the cited sections. Current web pages are mutable; this first set does not bundle source HTML or claim immutable preservation. Current manuals were not independently checked against historical executables. ISO full text, national standards, PCR/EPD rules, historical original reports and native software execution are outside the completed review scope. A blocked EUR-Lex page and a missing ILCD mirror enumeration page provided no evidence; the accessible JRC ILCD ProcessDataSet documentation supplies the cited quantitative-reference fields.

## Claim method

The user-endorsed flow-pilot retrospective applies to every later revision and
addition through `editorial/concept-led-comparison.md` and the writing guide.
Before processing an original, check the permitted inspection, extraction and
redistribution scope. Verify the actual returned carrier rather than trusting a
filename or HTTP success: a home-page redirect, public preview, text capture and
archive member have different evidential scopes. Record only the inspected
pages/members/fields and the method used. Disjoint pages are not a continuous
read range; shared works and repeat acquisitions are not independent support.

Append a precise new reading event to the existing work/carrier identity where
appropriate. Do not copy one work's appraisal into another, advance an uninspected
member's reading date or silently move an old locator. Genuine corrections are
allowed through an explicit correction/version disposition that preserves the
earlier identity and reviews affected claims and outputs. Restricted originals
and derivatives stay within their rights boundary. An unavailable source limits
the corresponding claim and comparison, not every independent research unit.

A source statement paraphrases only the cited content. Interpretation explains a source within its scope. Synthesis connects explicit premises, keeps their caveats and cannot create new normative authority. Calculation records assumptions and arithmetic; hypothetical values remain hypothetical. Proposals identify rationale and alternatives rather than pretending a source required the proposal. Reviewed means agent source checking for the stated scope; it is not human expert approval or certification.

Every substantive factual MDX assertion renders its canonical catalog claim or is visibly marked as a hypothetical illustration, question, editorial policy or research task. Repeated explanatory prose must preserve the canonical statement's scope. Claim IDs are stable; meaning-changing edits create review obligations. Evidence links say supports, qualifies, contradicts or context. Counterevidence is retained rather than averaged into a confidence score. Absence from the bounded search is not evidence of nonexistence.

Concept labels are distinct from meaning. Each concept links definition claims scoped to their source systems; mappings require direction, conditions and supporting claims. The initial functional-unit/reference-flow relation records relatedness, not equivalence or universal computable conversion. Contextual mappings do not authorize transitive equivalence.

## Ongoing retrieval and updates

A maintainer checks official source announcements weekly, screens candidate literature monthly and plans quarterly topic synthesis, adjusting cadence through a recorded amendment when workload or change rates justify it. This is an initial maintenance policy, not evidence that any automated monitor is already running. Before expanding a topic, write its databases, multilingual queries, date limits, eligibility rules, screening responsibility, full-text access needs and stop conditions. Preserve exclusions and failed access.

On new evidence, capture source identity and rights, extract exact locators, assess support/contradiction and identify affected claims. Changes to source content, claim premises, concepts, mappings and numerical inputs trigger dependent review. Review the entire affected public closure before republishing; avoid silently dropping qualifiers. Changes that may alter recommendations, cross-standard interpretations or scientific conclusions require domain review; until such review occurs, disclose the limitation and keep conclusions appropriately scoped.

Keep retrieval cutoff, evidence check date and substantive modification date distinct. Deployment time proves none of them. Release history binds the accepted catalog and content versions; later errata or withdrawal must be discoverable from old HTML/PDF release identity without changing the historical bytes. Public exports use only the reviewed publishable closure and do not contain private originals, draft conclusions or internal research artifacts.

## Acceptance and later work

Automated validation checks IDs, references, required reasoning, public dependency closure and update propagation. Substantive review checks source entailment, applicability, counterexamples, caveats and unintended normative claims. Browser review checks whether a reader can find this evidence. These checks are separate and none establishes environmental truth by itself.

The initial pilot proposed version-bound originals, wider standards/history, native waste examples and functional-equivalence work. Later units have addressed bounded portions, including the completed flow pilot. Select current gaps and next executable questions from the execution ledger and continuation inventory; do not repeat those examples merely because they were once future work. Counts still do not establish field-wide completeness.

## Approved research and manuscript expansion

The 2026-11-04 approval supersedes the design-only gate for the mission in `lca-book-goal.md`; exact baseline and ongoing task identities are in `book-execution.md`. The first wave follows official institutional originals and reference chains for framework history, functional comparison and interpretation, while separately broadening classic/community discovery. It is a targeted foundational reading programme, not an exhaustive or formally completed systematic review.

The discovery register preserves actual query dates/channels and old seed-check dates; acquisition and partial reading do not upgrade a whole work to read. The reading register identifies selected ranges, offsets, carrier hashes, independence and limits. Missing original SETAC books, incomplete event matches, ISO full-text access and uneven global coverage remain visible. No historical guide's provision is attributed directly to an unread ISO clause or silently treated as current universal practice.

Evidence-driven chapter changes are recorded in the reading ledger with triggering passages and affected units, then applied to the goal/argument plan. Prose distinguishes institutional explanations, project inference and proposed reading structure. A separate source-bound substantive review precedes delivery; corrections update exact locators and preserve necessary qualifiers. All promoted first-wave claims carry actual agent source-check status, not expert scientific endorsement.

## Connected teaching-case review

For CASE-WALL-CONNECT, review service plans, units, process demand and balance, gas identities, factor version, comparison estimand, shared parameter and tolerance separately. The tolerance is an invented demonstration criterion fixed for the reconstruction, not a preregistered empirical decision or accepted stakeholder standard. Exact arithmetic does not propagate the IPCC factor uncertainty or other omitted uncertainty.

Inspect the materialized prose against the same immutable public input and both substrate scenarios. Keep the deliberately truncated inventory, fixed technology, absent probabilities and unavailable source-PDF verification visible. A future factor/source/assumption change reaches the dependent case claims and must pass the whole affected review closure before publication. Re-reading the same official extraction through another channel is not independent scientific confirmation.

## Responsibilities and competing joint-product questions

The expanded framework chapter compares actual outputs and tasks in dated sources: inventory/profile handoffs, design options, feedback and checked recommendations. Earlier feedback and later improvement recommendations prevent an unsupported clean replacement narrative. Independent review found one ambiguous pronoun that could confuse normalization with characterization; the final wording explicitly names characterization and valuation and was rechecked against UNEP pp21–22.

The joint-product chapter first reconstructs the positive physical alternatives and only then defines a comparison residual. Independent design review clarified the treatment denominator and distinguished physical top-up from its legitimate cancellation in a reduced residual. Final semantic review checks every case paragraph, the distinct1998/2005 adequacy arguments and the source/correction limits. Arithmetic and code review are separate from source entailment and from any real-world supplier-response or scientific validation.

## Finished prose is the publication gate

Apply `_docs/reader-publication-contract.md` and the [writing and teaching guide](editorial/readable-writing-and-teaching.md) to every new or revised chapter. Use a concrete reader task to check whether the actual chapter supplies what a reader needs to explain or judge. Keep source review separate from continuous reading and rendered-output checks. Source discipline alone does not qualify a reader deliverable: the argument must progress continuously and finish its declared question. Remove author-workflow narration, repeated status templates and development promises; retain real scientific conditions, disagreements and explicit invented data. Archive the removed process history in development Markdown. Each actual book chapter requires one continuous annotation sequence. Website navigation and book/print order may differ while sharing canonical prose and evidence; migrate note plans to the actual assembled chapter boundaries. The reviewed complete edition contains 40 units: two front-matter units,32 chapters, two substantive method notes and four calculation appendices. B04/B10/B15/B25/B32 are independently assembled chapters; B27 uses one shared source with a continuous 37-note plan and a separately reviewed study table. The 120 formal sections are actual argument units. Whole-book acceptance requires the recorded continuous reader review and explicit dispositions; structural counts alone still cannot complete research, empirical teaching or formal-edition obligations.

## Historical numerical reconstruction

Separate reproduction of a source table's aggregation and units, a disclosed component calculation, and the original complete model. Fix the actual printed reference quantities and inspect table headings and cells before computing. Report gaps without inferring an error cause or tuning undisclosed inputs. A conditional bound on displayed-coefficient rounding does not cover undisclosed mass precision or empirical uncertainty. Bottle and package uses refer to different objects; comparing scenarios that change both does not isolate either one. New selected passages extend the existing work and reading identity; repeated carriers and independent arithmetic checks are not independent empirical data. Public exposition explains the actual calculations and limits; access attempts, review handling and remaining execution stay in development Markdown.

## Empirical calibration and probability meaning

Identify the sampled population element, sampling design, estimand and actual
reported statistic before assigning a distribution. Distinguish re-evaluation of
published summaries from rebuilding estimates using raw observations. A later
paper that reuses a dataset is not an independent empirical confirmation. Keep
source-internal numerical conflicts with their exact locations and unknown cause;
do not tune a missing input to make them agree.

For the pedigree illustration, separate a reference-group GSD ratio, an assumed
independent multiplicative component, and a squared-GSD representation. State the
additional assumptions when comparing these quantities. A hypothetical inventory
median and basic dispersion do not become source-derived measurements merely
because one additional factor has a published origin. Scoring reproducibility,
factor calibration, distribution coverage and domain applicability require
different evidence. The official scoring-test supplement extends the existing
work/reading identity; it does not establish correct scores, a training effect,
or effectiveness of the paper's newly proposed matrix.

## Evidence for an internal process and IO boundary

Record the work and its carrier separately when chapters of one thesis reprint
different papers. A numerical reproduction starts at the earliest supplied inputs.
For the Suh example, the displayed residual matrices permit a block solve. A
separate account-level reproduction requires unreduced supply, use and emissions
records, prices, period alignment and mappings. Retain conflicting price labels
with their original locations. Keep a published hypothetical comparison, an
author-designed counterexample, database price sensitivity and a reply available
only through its abstract in distinct evidence records.

For ecological-scarcity scores, trace a policy objective, the conversion to a critical annual load, the normalizing load and the published factor separately. Retain the baseline year and the factor edition when an estimate is revised. A ranking test requires the same service across alternatives; a change in the composition of one score supports a different claim. Independent checks distinguish exact reconstruction from published inputs, model sensitivity and observations of actual environmental change.

For a preference-based weight, trace the question actually shown to respondents, the unit of the estimated attribute coefficient and the reference unit of the published damage factor. Record whether the elicited outcome concerns one person, one household or a national total. Matching demographic tables establish common reported descriptors. Claiming identical microdata, deducing exclusions or substituting a later set of weights requires additional evidence. Distinguish arithmetic consistency with a reported number from a documented estimation procedure and an experiment on actual payments from the estimated price of a modelled loss.

For complete-study interpretation, identify which reported comparison serves the stated question and which missing data make it conditional. Review comments, author replies and the final artifact each require locators. An acceptance statement does not establish that every promised edit appears consistently in the released text. Behaviour frequencies with respondents as their denominator require an explicit mapping before being used as bag-weighted material substitutions.

For recovered-material chains, inspect physical processing and the point of substitution before applying quality factors. Keep burden attribution, modeled avoided activity and observed causal response separate. Compare fixed-service accounting choices with their actual assumptions; a changed reference efficiency prevents attributing the whole difference to one rule. Inspect the original correction alongside the original equation and distinguish a later stated rule from an inferred repair. A cycling experiment's stopping condition, sample removal, filler changes and omitted industrial operations must accompany any claim about material lifetime. Review the actual source table before inferring a grade mapping from generic categories.

For institutional application, read the provision's actor, version, modal force
and scope before tracing the chosen activity or output. Check the actual public
artifact and its review object separately. Historical rules, partial updates and
later transition guidance must not be collapsed into a single current method.
Defaults remain assumptions, and an observed reporting or activity relation does
not certify native implementation. Model comparisons need their own design,
units and actual applicability constraints; preserve a same-method requirement
when evaluating claims about country-specific methods and keep a regression's
predictive response separate from an intervention effect.

## Particulate pathway checks

Trace source emissions, atmospheric formation, receptor exposure, health
response and severity through their actual denominators. Check cohort exposure
assignment and adjustment separately from later baseline, age and outcome
choices. A WHO age standard does not replace the original risk population or
severity evidence. Equal factor names and units do not prove compatible
inhalation conventions, endpoints or reference states.

For response comparisons, name the working point, counterfactual and finite
interval. Distinguish parameter distributions from model, transfer and causal
uncertainty. For precursor chemistry, retain whether the perturbed quantity is
source emission or ambient total species and whether the output is particle
mass, inhaled mass or damage. A reduced model's comparison with its parent and a
field-constrained mechanism supply different evidence.

Inspect formal corrections alongside the original table and implementation.
Keep unresolved formula/table joins visible without changing source-reported
values. Source reviews, arithmetic, reader comprehension and actual publication
checks remain separate; none certifies an actual health intervention.

## Electricity service and response

Trace a delivery point through its actual grid activities before comparing
factors. Keep each segment's input/output loss denominator, plant/balancing-area
membership, clock convention and observed missing/zero values explicit. Separate
adjusted annual emissions, statistical estimands, original numerical model
responses and future capital scenarios. A native replay qualifies fixed code and
inputs only; a zero control or interpolation check does not establish an observed
intervention effect. Equal energy at different hours does not establish equal
final service. Inspect original release code, source data, actual versioned
outputs and technical documentation as different evidence layers. Preserve
unresolved printed/implemented distinctions and unpropagated uncertainty.

## Native exchange and format evidence

Keep original source records, migrated database objects, saved links, calculation
coordinates and reported totals as separate evidence. A readable binary marker
does not prove a current relational object exists. A saved edge can resolve while
its downstream treatment has no activity coordinate. Reference-flow type,
direction, signed amount and provider assignment must therefore be inspected
before describing preservation of a treatment service.

Bind native execution to the exact original archive, closed inspected database
tree, loaded modules and explicit target, parameter, allocation and method
settings. Independently derive expected source relationships before solving.
Retain source-model discrepancies after explaining their numerical residual;
an explained omission does not turn a failed original comparison into a pass.
Use quantity-appropriate tolerances, and distinguish treatment-direct inventory,
whole-system inventory of the same flow and a complete characterized total.

A modern module replay of a migrated example does not establish the historical
desktop version's behavior. Native format self-roundtrips retain their actual
extensions and export scope; a system-only LCI export cannot test method
preservation. Author-created zero/absent-factor controls examine retained
information and carry no environmental interpretation. Public exposition uses
minimal attributed source quantities and reviewed derived observations, while
complete originals, native exports and full data vectors remain private.

## Original framework and reception comparison

Compare the actor, input, operation, output and return condition before assigning
cross-version equivalence. A Guide, scientific background and operational data
volume serve different readers; control that genre difference within one edition.
Keep the report's date, translated preface, bibliographic identifier and actual
carrier distinct. An author's description of a standard or workshop draft is
attributed historical evidence, not direct qualification of that original.

For original hypothetical models, independently solve the stated balances and
compare selected results without silently correcting printed discrepancies.
Contribution shares, derivatives and normalized local responses have different
denominators. A finite coefficient change is a separate calculation and does not
establish an engineering option. For external uptake, trace the actual factor,
transformation and reported score, retain counterexamples and unexplained gaps,
and distinguish common institutional lineage from independent confirmation.


## Climate response, timing and version

Read the unit pulse, background, reference response and each integration or
convolution before choosing a factor. Check main/supplement/correction rows and
methane carbon budgets independently of shared substance names. Publication date
does not prove adoption of a correction. Distinguish re-evaluation of a published
fit, native execution, model comparison and observational calibration/validation.
When a printed dynamic equation leaves the rate/cumulative-input convention
ambiguous, define the input and derive a dimensional pulse-sum check without
inventing the behavior of unavailable software.

Freeze numerical expectations before execution. Exact historical-grid reproduction
and step-size sensitivity remain separate results. Source coefficients, selected
runtime observations and synthetic histories require separate metadata. Annual
rates, completed-interval sums, absolute temperature and a change relative to prior
history are not interchangeable. In a methodology dispute, match the formula
version actually criticized and separate physical approximation from distribution
or institutional adoption. No arithmetic sign confers policy authority.

## Meaning-preserving monograph revision

Before rewriting an established unit, freeze its canonical claims, source/premise closure, case input/publication bytes and old public reference meanings. Recheck sources where a smoother phrase would widen a proposition: nominal service does not prove equal actual function; data reuse does not prove model reuse; favorable committee conclusions do not imply every chapter received peer review. Record original acquisition and new selected reinspection separately.

Retain an existing claim identity when its proposition and material qualifications remain, including a correction of compressed source attribution. A materially new historical synthesis gets its own identity and explicit premises. The opening/final-synthesis unit reuses registered primary passages and four new bounded synthesis records; its source checks are separate from continuous reader judgment and rendered publication. Historical container questions, a synthetic wall comparison and one carrier-bag study do not establish a universal progress narrative. Arithmetic recaps without copied numerical outputs still depend on their original case-bound premises.

Scope corrections found during rewriting propagate to dependent prose and evidence summaries. The source-review log records the CML three-level distinction, ILCD uncertainty versus resource limitations, exact UNEP draft/committee review scope, actual-function objections in the bag report, named USEtox model zero and bounded reuse of reported foreground results. Frozen numerical case versions and releases remain unchanged.


The container monograph unit preserves all36original propositions while moving six case-bound paragraphs into a substantive appendix. The new main-text synthesis explains the local path through process inputs, common system basis and new-glass demand without copying unbound numerical results. All53historical input facts were reinspected against selected original table cells and units; input bytes and numerical evaluation remain fixed. Four prose-template antecedents explicitly name their new main-text/appendix objects and receive renewed review. The policy chapter preserves the conditional cited energy estimate and unknown other-spending demand, the1972/1973work/carrier distinction and the explicit return to the1974report's late1973context. Actual reading scope and review disposition are recorded in the unit protocol; none supplies complete historical software or policy-effect qualification.


A functional-reference rewrite preserves the difference between a service requirement, a reference object in its methodological use, a dataset quantitative reference and a model's activity requirements. Conditional functional comparability does not waive applicable category or comparative-assertion requirements. Keep Format1.1's type condition and internal-exchange scope, the EPA example's joint purpose/value conditions and CML's indirect ISO attribution. A maintenance countercase remains an author assumption; source guidance about additional processes is separate. Raw explanatory paragraphs promoted into canonical records receive explicit identities, evidence roles and review; ordinary navigation retains its actual meaning and destination. New selected inspections append to existing work/carrier/readings without rewriting prior acquisition or reading events.

For the process-network exposition, keep net external demand distinct from internal process scaling, and bind a multiplier to its stated reference record. A time-valued multiplier requires the particular time-rate representation; neither an abstract multiplier nor a solved product balance establishes equipment starts, dynamic scheduling or elemental conservation. Square/nonsingular conditions concern the stated algebraic solution, not empirical validity or arbitrary infinite-series convergence. A source sample's internal numerical inconsistency and a correction list's omission retain separate records; never silently repair the source or treat an unlisted page as certified. New passage reviews preserve old events and do not refresh unrelated chapter/appendix evidence merely because they share a PDF carrier.


For exchange-semantics revisions, preserve the distinction between reference and treatment objects, stored exchange signs and matrix signs, and a numerical omission explanation versus a repaired native graph. An explicit zero record and a missing factor can yield the same numeric cell while retaining different evidence states. Reusable definitions must remain intelligible in concepts and fine routes as well as the book. Append dated manual/original selections without rebinding old public reading anchors; changed claim-level explanatory scope requires precise evidence roles, not a blanket refresh of other records sharing that source.


A closing synthesis must retain distinct analytical roles when returning to cases:
container delivery comparison versus policy scope, controlled wall activity changes,
and the bag study's model thresholds versus actual use, category tradeoffs and
review limits. Shared terminology, monetary units, time coordinates and source
inputs do not establish equivalence. Preserve source-specific probability and
quality positions without inventing field consensus. A compressed source history
may leave the closing exposition only while its substantive public destination,
exact premise connection and original citation identity remain qualified.

Independent reading of the opening and completed final part is a bounded coherence
check. Its omissions must be named, and optional ideas for other chapters do not
become fabricated new cases or proof of whole-book approval. Cached selected text
rereading is recorded separately from new acquisition and visual original review.

For particulate selection, keep the original intake-to-damage example intact
while moving complete technical explanations to a real reader appendix. A
source-height mixture reversal concerns exposure weights, not comparative
particle toxicity. IER/GEMM comparisons distinguish the fitted outcome from the
burden subsequently estimated, and retain shared data and parameter eras.
Nonlinear finite changes require the actual interval; ambient chemical inputs
are not source-emission interventions. An original-versus-matched factor-table
comparison can establish a specific delivered difference without establishing
the mapping algorithm or a software runtime. A newly generated carrier of the
same work gets a separate artifact and reading event. Reader clarification of
emission-by-CF summation receives a bounded source recheck; it does not reopen
or rewrite the immutable numerical templates.

## Post-checkpoint revision tooling

All post-checkpoint revisions registered under `config/revisions/` use the
repository-tracked scripts in `scripts/` (without modifying the pinned
`package.json` manifest):

- `node scripts/revision-apply.mjs <spec.mjs> [--allow-case-binding]`: applies a
  declarative revision spec against clean `git HEAD` baselines, enforces the
  Clean-Delivery Guard (no internal `cl-...` IDs in reader-facing rationales or
  correction scopes), preserves H2 count/anchors and premise ordering, blocks
  `caseBinding: true` edits unless `--allow-case-binding` is explicitly paired
  with a `knowledge/cases/*.publication.json` file transition, writes review
  evidence, and updates `config/revisions/index.json` and `revisionsIndexPin`.
- `node scripts/revision-refresh.mjs <revId> [--css] [--skip-build] [--no-verify]`:
  runs `pnpm validate` and `next build`, materializes public download payloads,
  recomputes exact `publicArtifacts` fingerprints (and `asset:reader-css` when
  `--css` is passed), updates `index.json` and `revisionsIndexPin`, and verifies
  with a full `pnpm build`.
- `node scripts/revision-ui.mjs <revId> --task <task> --title <title> --rationale <text> --routes <r1,r2> [--html <paths>]`:
  registers a pure UI/layout revision with `asset:reader-css` and optional HTML
  artifact fingerprints.
- `node scripts/reader-extract-text.mjs [--out-dir <dir>] <label:relRoute> [...]`:
  extracts clean rendered prose, tables, and notes from static HTML under `out/`
  for zero-context reader audits using the bundled HTML parser.

## Bilingual meaning-equivalent authoring workflow (`#246`)

Each English batch (pilot, Part I–VII, or global reference apparatus) executes the following loop without literal sentence-by-sentence translation:

1. **Meaning card**: For every claim paragraph in the batch, extract propositions, quantities/units, comparison pairs, validity conditions, negation/modal strength, and primary source bindings (recorded privately in `_docs/editorial/en/`).
2. **English authoring from primary sources**: Write natural English academic prose from the meaning card and original English primary sources (ISO, ILCD, PEF, GHG Protocol, IPCC, journal papers), rather than back-translating Chinese paraphrase.
3. **Bilingual meaning audit**: An independent auditor compares Chinese and English paragraph-by-paragraph strictly on propositions and invariants (not wording).
4. **Divergence classification**:
   - *English omission/drift*: revise English prose.
   - *Chinese ambiguity/error*: amend Chinese in the **same PR** using `scripts/revision-apply.mjs` + `scripts/revision-refresh.mjs`, refresh `zhDigest`, and re-verify English.
   - *Audience-context need*: add a labeled edition-specific note (`zh-only` or `en-only`) registered in `knowledge/editions/alignment.json`, with shared evidence IDs for any factual claim.
   - *Legitimate stylistic difference*: log rationale in the bilingual audit record.
5. **Independent zero-context readers**: A zero-context English reader (persona: English-speaking LCA practitioner/researcher) reviews every English chapter continuously; whenever Chinese prose was modified or a `zh-only` note was added, a zero-context Chinese reader rereads the affected Chinese chapters.
6. **Structured 3-commit PR layout**: Commit 1 = Chinese revision & checkpoint refresh (if any); Commit 2 = English layer (`knowledge/editions/en/**`, `content-en/docs/**`, `config/editions/en/**`, `knowledge/editions/alignment.json`); Commit 3 = bilingual audit records & review evidence.
7. **Automated parity & output checks**: Run all Chinese validation/checkpoint gates plus English parity validators (coverage, structure, `zhDigest` staleness, numeric/unit multisets, evidence sets, `Unverified` parity, Han leakage, English process-prose/draft-chapter leaks, same-locale links, hreflang) before PR submission.

## Standing bilingual correspondence on every change (2026-11-27, `#302`)

The batch workflow above now applies to every change, however small, and to every public surface (`_docs/lca-book-goal.md` §2.17):

1. **Same delivery.** A PR that adds, rewrites, deletes or moves public content in one language updates the other language in the same PR. Do not merge a one-language change with a promise to "sync later"; `pendingSync` claims may not appear on published pages.
2. **Meaning level.** Fill the meaning card (propositions, objects, quantities/units, comparison pairs, conditions, attribution, modal strength, unverified status, table semantics) for each changed paragraph or UI string, then write each language idiomatically from it. Literal sentence mirroring and unrevised machine translation fail review.
3. **All surfaces.** Chapter prose and notes; tables and captions; front matter and reading guides (`config/reader-guide.json` ↔ `config/editions/en/reader-guide.json`); home pages (`components/zh-home-page.tsx` ↔ `components/en-home-page.tsx`); navigation, breadcrumbs and pagination (`lib/reader-numbering.tsx`); Book Guide, print, `/changes/`, claims, concepts, sources, research and timeline pages; page titles and descriptions. UI labels follow each language's reader conventions; equivalence is of function and information, not wording.
4. **Registered differences only.** Content differences are limited to registered `zh-only`/`en-only` notes. Structural differences need an entry in `config/editions/en/parity-exceptions.json` with rationale and removal plan; unused entries fail validation.
5. **Checks.** `pnpm validate` runs `scripts/reader-bilingual-parity.mjs` (page sets, `meta.json` order, H2/H3 counts, ordered claim IDs, tables, `ReaderSection` anchors, `TeachingCase` IDs, reader-guide identities and targets, English frontmatter, published English claims). It detects structural drift only. Changes touching prose or UI text also need a bilingual meaning review recorded with the unit's review evidence, and UI changes need both rendered locales inspected.

8. **Do not mistake parity for quality.** A clean parity run shows the skeletons match; it does not show that either edition is correct, readable or scientifically sound.

## Context-isolated third-party desktop App blind review (2026-12-02, `#378`)

Under the Wave 2 deepening and expansion programme (`_docs/editorial/2026-12-02-deepening-and-expansion-programme.md`), substantive manuscript expansions, new high-conflict chapters, reproducible numerical cases and whole-book rereads add **cross-model, context-isolated third-party blind reviews** via locally installed desktop Apps—specifically **`DeepSeek Harness.app` (`DeepSeek V4.1 Flash Max`, full access)** and **`ChatGPT.app` (Codex mode, `GPT-6.2 Astra High`, full access)**—operating over the active book worktree (`<book-worktree>`) under six mandatory isolation invariants:

1. **Fresh blank session and frozen worktree per review.** Every third-party review starts in a newly created blank chat/thread with the local project binding, full-access toggle, and required model tier verified before dispatch; never reuse an authoring or prior-package conversation. The primary agent freezes `<book-worktree>` (zero edits or commits) while any third-party review is running so inspected diffs and digests cannot drift.
2. **Same working directory, read-only discipline verified by pre/post SHA-256 manifests.** Desktop App full-access mode is an operational read-only discipline, not a kernel-enforced filesystem sandbox, and `git status --porcelain` / `git diff --stat` alone cannot detect edits to already-modified or untracked files. Every prompt therefore mandates strictly read-only inspection, and the primary agent captures a complete pre-review and post-review manifest (`HEAD`, `git status --porcelain=v1 -uall`, and exact SHA-256 digests of every dirty/untracked file and reviewed target) to verify zero mutation.
3. **Zero writing-context or cross-reviewer leakage.** Generate prompts strictly from the neutral templates in `_docs/editorial/third-party-blind-review-template.md`. Every git diff command MUST be path-scoped (`git diff <BASE_SHA> -- <EXPLICIT_PATHS>`); never use an unscoped `git diff <BASE_SHA>...HEAD`. Never write `_docs/editorial/review-evidence/<unit>/review-summary.json` until ALL independent blind reviews for the unit have completed, and explicitly prohibit reviewers from opening `_docs/editorial/review-evidence/**`, `_docs/editorial/en/**` (meaning-card drafts), or scratch notes. Never paste the primary agent's chain-of-thought, self-justifications, or findings from another reviewer.
4. **Rendered-prose vs. source-record separation and tiered channel assignment.** Supply rendered HTML / extracted reader text (`out/` via `node scripts/reader-extract-text.mjs`) for continuous reader and Clean Public Delivery checks (`0` internal IDs in rendered output), and supply raw `.mdx` + `knowledge/catalog.json` + `knowledge/editions/en/claims.json` separately for claim/evidence/premise verification so legitimate `<Claim id="..." />` source syntax is not misclassified as public leakage. DeepSeek Harness (`DeepSeek V4.1 Flash Max`) anchors Chinese academic readability, logical rigor, formula/matrix checks, Chinese/East-Asian context, and ZH↔EN meaning fidelity; ChatGPT Codex mode (`GPT-6.2 Astra High`) anchors native English scholarly prose, EU/US/ISO/UNEP/GHG Protocol technical accuracy, controversy neutrality, and cross-chapter coherence. High-conflict new chapters, worked numerical cases, and whole-book rereads undergo dual-App cross-review alongside internal primary-source audits.
5. **Independent verification and structured archival.** Treat every third-party finding as advice to verify against primary sources and repository contracts rather than blindly applying edits: fix verified errors, and document primary-source rebuttals for rejected/false-positive comments. Preserve the existing `independentReviews` array for internal subagent audits and record desktop-App blind reviews in a companion `thirdPartyReviews` array inside `_docs/editorial/review-evidence/<unit>/review-summary.json` (storing `app`, `model`, `date`, `sessionIsolated`, `prePostManifestMatched`, `initialVerdict`, `remediationVerdict`, and per-finding `disposition`). Cross-model blind review remains `scientificApproval: false` and does not substitute for external human domain expert peer review.
6. **Same-channel isolated remediation verification.** Any verified Blocking finding is re-checked after remediation ONLY on its originating App/channel in a fresh blank session using Template D with objective testable pass/fail criteria (scoped exception to cross-reviewer non-disclosure; never feed Reviewer 1's findings to Reviewer 2 and never negotiate approval inside the prior review thread), logged explicitly as remediation verification rather than a new independent blind review. If a desktop App requires login, workspace selection, model switch, CAPTCHA, or OS permission confirmation, pause and request user confirmation rather than bypassing controls or downgrading models.
