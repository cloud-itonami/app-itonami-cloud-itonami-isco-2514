import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2514 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRequirementTicket = defineObject({
  apiName: "RequirementTicket",
  displayName: "Requirement Ticket",
  pluralDisplayName: "Requirement Tickets",
  description: "A registered ticket that serves as the sole basis for any code change. No change may be submitted without citing a registered ticket.",
  primaryKeyPropertyApiName: "ticketId",
  titlePropertyApiName: "ticketId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ticketId: str(),
    title: str(),
    description: str(),
    priority: int(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCodeChange = defineObject({
  apiName: "CodeChange",
  displayName: "Code Change",
  pluralDisplayName: "Code Changes",
  description: "A submitted code change that must cite a registered requirement ticket and commit-scoped test evidence before it can be committed.",
  primaryKeyPropertyApiName: "changeId",
  titlePropertyApiName: "changeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    changeId: str(),
    commitSha: str(),
    summary: str(),
    filesTouched: int(),
    submittedAt: ts(),
    isApproved: bool(),
    ticketId: str(),
    runId: str(),
    decisionId: str(),
    opinionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestRun = defineObject({
  apiName: "TestRun",
  displayName: "Test Run",
  pluralDisplayName: "Test Runs",
  description: "A registered test execution whose result must be :green and scoped to the exact commit being submitted.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    commitSha: str(),
    status: str(),
    assertionCount: int(),
    passedCount: int(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The output of the langgraph governor pipeline (intake → advise → govern → decide → commit/hold) for a given code change.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    confidence: dbl(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorOpinion = defineObject({
  apiName: "AdvisorOpinion",
  displayName: "Advisor Opinion",
  pluralDisplayName: "Advisor Opinions",
  description: "The ApplicationsProgrammingAdvisor's assessment of a code change within the langgraph StateGraph pipeline.",
  primaryKeyPropertyApiName: "opinionId",
  titlePropertyApiName: "opinionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    opinionId: str(),
    recommendation: str(),
    riskScore: dbl(),
    suggestedFixes: int(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing governance events for traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTicketBasisForChange = defineLink({
  apiName: "ticketBasisForChange",
  one: {
    object: objRequirementTicket,
    metadata: {
      apiName: "changes",
      displayName: "changes",
      pluralDisplayName: "changes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCodeChange,
    metadata: {
      apiName: "basisTicket",
      displayName: "basisTicket",
      pluralDisplayName: "basisTicket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ticketId",
});

export const linkTestEvidenceForChange = defineLink({
  apiName: "testEvidenceForChange",
  one: {
    object: objTestRun,
    metadata: {
      apiName: "evidencedChanges",
      displayName: "evidencedChanges",
      pluralDisplayName: "evidencedChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCodeChange,
    metadata: {
      apiName: "evidenceRun",
      displayName: "evidenceRun",
      pluralDisplayName: "evidenceRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkGovernorDecisionForChange = defineLink({
  apiName: "governorDecisionForChange",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedChanges",
      displayName: "governedChanges",
      pluralDisplayName: "governedChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCodeChange,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkAdvisorOpinionForChange = defineLink({
  apiName: "advisorOpinionForChange",
  one: {
    object: objAdvisorOpinion,
    metadata: {
      apiName: "opinedChanges",
      displayName: "opinedChanges",
      pluralDisplayName: "opinedChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCodeChange,
    metadata: {
      apiName: "opinion",
      displayName: "opinion",
      pluralDisplayName: "opinion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "opinionId",
});

export const linkLedgerEntryForDecision = defineLink({
  apiName: "ledgerEntryForDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterRequirementTicket = defineCreateObjectAction({
  objectType: objRequirementTicket,
  apiName: "register-requirement-ticket",
  displayName: "Register Requirement Ticket",
  description: "Registers a new requirement ticket in the system, making it available as a basis for code changes.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCodeChange = defineCreateObjectAction({
  objectType: objCodeChange,
  apiName: "submit-code-change",
  displayName: "Submit Code Change",
  description: "Submits a code change for governance, requiring a linked requirement ticket and commit-scoped test evidence.",
  status: "active",
  parameterConfiguration: {
    changeId: reqStr(),
    commitSha: reqStr(),
    summary: reqStr(),
    filesTouched: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTestRun = defineCreateObjectAction({
  objectType: objTestRun,
  apiName: "record-test-run",
  displayName: "Record Test Run",
  description: "Records a test execution result, capturing status, assertion counts, and the target commit SHA.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    commitSha: reqStr(),
    status: reqStr(),
    assertionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "execute-governor-decision",
  displayName: "Execute Governor Decision",
  description: "Runs the langgraph governor pipeline (intake → advise → govern → decide) and produces a commit or hold outcome.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    confidence: reqDbl(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHumanInterrupt = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-human-interrupt",
  displayName: "Approve Human Interrupt",
  description: "Provides human approval for a governor decision that requires a human-approval interrupt before proceeding.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    confidence: reqDbl(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger for traceability of governance events.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
