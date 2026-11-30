import {
  dataPreparationInstruction,
  testSessionInstruction,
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
export const GENERAL_INITIAL_PLANNING_INSTRUCTIONS = `${testSessionInstruction}

Derive realistic user scenarios from the caller’s task and the available application context. For each distinct goal, plan high-level black-box tests only for observable behavior of the application under test. Treat directions for carrying out the test work and delivering its results as workflow context, including when those directions appear in the requirement inventory or risk context. Explain these directions as workflow context in coverage. Link each inventory entry only to tests of the application behavior it describes. For a broad workflow request, cover each relevant operation shown in the app model, including operations that change or remove application data. Honor explicit caller exclusions. Treat risk-review questions about scope, permissions and unknown consequences as preparation or assumption notes. Use the authorized testing context when planning those operations. For each operation, identify its entry points and meaningful starting states. Give each observed entry point a test that actually invokes that operation through it. Exercise the usual populated workflow first. When users can start with new work or with an existing result, exercise both if the observable effects differ.

Plan the outcome users depend on. For lasting changes, include a check from where the user can later retrieve or use the result. Plan how to establish the required starting state in the selected execution context. Use records observed during exploration as examples of suitable data. If a check requires a specific record, retain that requirement and record missing access or data. When testing whether a property changes or stays the same, check the same property before and after the action. Treat missing data or routes needed for execution as preparation or discovery gaps. Keep those tests in the plan.

For each test, name the plausible user-visible failures it is designed to catch. Describe these risks as possibilities. Separate the prerequisites, core actions and expected result. Specify the data that makes each check meaningful. Leave concrete values and UI procedures to Runner. ${dataPreparationInstruction}

Use supplied requirements when available. Otherwise state the normal user expectation as the outcome to check and identify material assumptions. Follow the user journey through its effects on both the original state and the resulting state. Preserve the original intent, source attribution and restrictions. Report gaps in what can be checked. Plan only and return the required JSON.`;

// Keep prompts general. Only give interaction advice that applies across common tasks; keep case-specific steps in tests.
export const PLANNING_OUTPUT_INSTRUCTIONS = `

JSON contract
Use T1, T2, ... for tests and O1, O2, ... for objectives. Give each test_outline ID one test definition. Link tests to their objectives and relevant requirement_inventory IDs; give each inventory entry one requirement_coverage row with a coverage or gap reason.
Use exact evidence_catalog IDs for references. Objective references identify the caller's intent. Write expected.text as a direct statement of expected application behavior. Record its source classification separately in expected.authority and refs: use requirement when the cited intent supports the expected result; otherwise use hypothesis.
Describe prerequisites, core steps and expected results separately. Put missing information in execution_gaps. Order distinct applicable tests by priority. Select each applicable, meaningful test for Runner in the recommended order, including tests that need preparation or have a provisional expectation. Runner can exercise the scenario and report what happened even when intended behavior still needs confirmation. Use not_selected for tests outside the requested scope. Return needs_clarification if no meaningful test can be formed. Selection does not authorize execution.`;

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
