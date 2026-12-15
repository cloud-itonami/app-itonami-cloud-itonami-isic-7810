export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7810" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-781-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityemploymentagency" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7810" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Employment Agency Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7810 employment agency operations covering candidate intake, regulatory assessment, matching, placement, and follow-up governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-employment-agency-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CandidateRecord": "entityId",
  "PlacementAgreement": "entityId",
  "RegulatoryAssessment": "entityId",
  "EmployerOrganization": "entityId",
  "GovernorPolicy": "entityId",
  "MatchProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-candidate-intake": {
    "objectType": "CandidateRecord",
    "primaryKey": "entityId"
  },
  "run-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "propose-candidate-match": {
    "objectType": "MatchProposal",
    "primaryKey": "entityId"
  },
  "finalize-placement-agreement": {
    "objectType": "PlacementAgreement",
    "primaryKey": "entityId"
  },
  "enforce-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
