export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2514" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-251-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityapplicationsprogramming" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2514" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Applications Programming Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2514 (Applications Programmers) covering requirement tickets, code changes, test evidence, and the langgraph governor pipeline that decides commit or hold." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-applications-programming-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RequirementTicket": "ticketId",
  "CodeChange": "changeId",
  "TestRun": "runId",
  "GovernorDecision": "decisionId",
  "AdvisorOpinion": "opinionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-requirement-ticket": {
    "objectType": "RequirementTicket",
    "primaryKey": "ticketId"
  },
  "submit-code-change": {
    "objectType": "CodeChange",
    "primaryKey": "changeId"
  },
  "record-test-run": {
    "objectType": "TestRun",
    "primaryKey": "runId"
  },
  "execute-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "approve-human-interrupt": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
