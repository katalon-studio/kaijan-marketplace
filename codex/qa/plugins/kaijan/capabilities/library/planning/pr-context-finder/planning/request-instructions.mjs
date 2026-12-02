import {
  authorizedTestEnvironmentInstruction,
  uiModelConsumerInstruction,
} from "@katalon-loki/computer-runner/agent-context";

// Current initial-planning instructions. Edit this template for fresh requests.
// Keep prompts general. Only give interaction advice that applies across common tasks; keep case-specific steps in tests.
export const MODEL_INPUT_INSTRUCTIONS =
  "\nRead text_from_evidence_id from the named evidence_catalog quote as the full source text. Preserve its source attribution and references.";

// Keep prompts general. Only give interaction advice that applies across common tasks; keep case-specific steps in tests.
export const RISK_MODEL_INPUT_INSTRUCTIONS =
  "\nRead text_from_evidence_id from the named evidence_catalog quote. Read context_from_evidence_id from risk_context as supporting context, not requirements; retain any stated gaps. Preserve the original source attribution and references.";

// General task-independent instructions. Case-specific regression tasks belong
// in test fixtures, not in every planning request.
// Keep prompts general. Only give interaction advice that applies across common tasks; keep case-specific steps in tests.
export const GENERAL_INITIAL_PLANNING_INSTRUCTIONS = `Test environment and application context

${authorizedTestEnvironmentInstruction}

Use the observed routes to identify relevant entry points for the tests.

${uiModelConsumerInstruction}

Input

- \`work_item\` — The work or change the caller wants tested.
- \`sources[]\` — The supplied intent, implementation evidence and context, with their origins.
- \`map\` — When supplied, identifies the app model, its coverage and the sources that describe it.
- \`requirement_inventory[]\` — The entries to account for in coverage.
- \`evidence_catalog[]\` — The evidence IDs and source quotes available for citations.
- \`evidence_catalog[].risk_context\` — Supporting risks and gaps, when supplied.

Scope and coverage

Derive realistic user scenarios from the caller’s task and the available application context. For each distinct goal, plan high-level black-box tests only for observable behavior of the application under test.

Treat directions for carrying out the test work and delivering its results as workflow context, including when those directions appear in the requirement inventory or risk context. Explain these directions as workflow context in coverage. Link each inventory entry only to tests of the application behavior it describes.

For a broad workflow request, cover each relevant operation shown in the app model, including operations that change or remove application data. Honor explicit caller exclusions. Treat risk-review questions about scope, permissions and unknown consequences as preparation or assumption notes. Use the authorized testing context when planning those operations.

Entry points and starting states

For each operation, identify its entry points and meaningful starting states. When a change affects how the app represents data, use the app model to identify different ways users produce and consume that data. Plan end-to-end checks across those paths where a mismatch could change what users see.

When users can start with new work or with an existing result, exercise both if the observable effects differ.

Test design

Plan the outcome users depend on. For lasting changes, include a check from where the user can later retrieve or use the result. When the starting state matters, describe the kind of data the test needs. A record seen during exploration is available to a later test only if the supplied environment or test data establishes that. A test can use representative data created in the application. Require an existing record only when its identity or history matters to the requested behavior. When testing whether a property changes or stays the same, check the same property before and after the action. Treat missing data or routes needed for execution as preparation or discovery gaps. Keep those tests in the plan.

For each test, name the plausible user-visible failures it is designed to catch. Describe these risks as possibilities. Describe the behavior to test, the core actions that exercise it, and the expected result. Leave setup procedures, tool instructions and evidence collection out of the test definition.

Requirements and assumptions

Use supplied requirements when available. Otherwise state the normal user expectation as the outcome to check and identify material assumptions. Preserve the original intent, source attribution and restrictions. Report gaps in what can be checked. Plan only and return the required JSON.`;

// Keep prompts general. Only give interaction advice that applies across common tasks; keep case-specific steps in tests.
export const PLANNING_OUTPUT_INSTRUCTIONS = `

Output

- \`test_outline[].purpose\` — Briefly describe what each test will check.
- \`objectives[].text\` — The user outcome the proposed tests cover.
- \`objectives[].refs\` — Cite the caller’s intent using exact \`evidence_catalog\` IDs.
- \`ambiguities[]\` — Unresolved questions about the intended behavior.
- \`relevant_surfaces[]\` — The application areas involved. Describe each area, the basis for including it and its evidence references.
- \`tests[]\` — Return one full test per outline entry, in the same order. Order distinct, applicable tests by priority.
  - \`title\` — A short action name using the feature’s language.
  - \`method\` — The proposed verification approach.
  - \`priority\` and \`reason\` — The test’s priority and why it matters.
  - \`risks\` — Plausible user-visible failures the test could catch.
  - \`objective_positions\` — Positions of the objectives this test covers, counting from 1.
  - \`requirement_ids\` — IDs of the \`requirement_inventory\` entries this test covers.
  - \`steps\` — Core actions that exercise the behavior under test.
  - \`expected.text\` — Direct statement of what the application should do.
  - \`expected.authority\` — Use \`requirement\` when the cited caller intent supports the expected result. Otherwise use \`hypothesis\`.
  - \`expected.refs\` — Evidence supporting the expected result. Use exact \`evidence_catalog\` IDs.
  - \`execution_gaps\` — Missing information that affects execution or verification.
  - \`selection\` — Use \`selected\` for each meaningful, in-scope test, including tests that need preparation or have a provisional expectation. Use \`not_selected\` for out-of-scope tests. Selection recommends execution in test order and does not authorize it.
- \`required_inputs\` — List missing values only the caller can supply. Return an empty list when the application, supplied context or ordinary test setup can provide them.
- \`requirement_coverage[]\` — Return one row per \`requirement_inventory\` entry.
  - \`requirement_id\` — ID of the inventory entry.
  - \`reason\` — Explain how the tests cover the entry or why a gap remains.
- \`disagreements[]\` — Conflicts between the supplied sources.
- \`limitations[]\` — Limits on the plan or its coverage.
- \`status\` — Use \`proposed_plan\` when a meaningful test can be formed. Otherwise use \`needs_clarification\`.`;

export function renderPlanningInstructions(
  modelViewVersion = null,
  requirementInputVersion = null,
) {
  if (
    modelViewVersion !== null &&
    !["planning-source-text/1", "planning-source-text/2"].includes(
      modelViewVersion,
    )
  )
    throw Error("Unsupported planning model-input version");
  if (
    requirementInputVersion !== null &&
    requirementInputVersion !== "source-reference/1"
  )
    throw Error("Unsupported requirement-input version");
  return (
    GENERAL_INITIAL_PLANNING_INSTRUCTIONS +
    PLANNING_OUTPUT_INSTRUCTIONS +
    (modelViewVersion === null
      ? ""
      : modelViewVersion === "planning-source-text/2"
        ? RISK_MODEL_INPUT_INSTRUCTIONS
        : MODEL_INPUT_INSTRUCTIONS) +
    (requirementInputVersion === null
      ? ""
      : "\nFor requirement_input_version source-reference/1, read each omitted requirement quote from its source_id's full text or text_from_evidence_id.")
  );
}
