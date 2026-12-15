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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7810 under ADR-2608130100 and ADR-0093.",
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

export const objCandidateRecord = defineObject({
  apiName: "CandidateRecord",
  displayName: "Candidate Record",
  pluralDisplayName: "Candidate Records",
  description: "A job-seeker enrolled in the community employment agency intake pipeline, carrying identity, eligibility, and matching metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    intakeTimestamp: ts(),
    workAuthorizationStatus: str(),
    yearsOfExperience: int(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlacementAgreement = defineObject({
  apiName: "PlacementAgreement",
  displayName: "Placement Agreement",
  pluralDisplayName: "Placement Agreements",
  description: "A formal agreement linking a candidate to a host employer for a specific placement engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agreementCode: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    hourlyRate: dbl(),
    complianceVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction anti-discrimination and work-authorization compliance evaluation for a candidate or placement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentTimestamp: ts(),
    riskScore: dbl(),
    passedFlag: bool(),
    findingsSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmployerOrganization = defineObject({
  apiName: "EmployerOrganization",
  displayName: "Employer Organization",
  pluralDisplayName: "Employer Organizations",
  description: "A host employer or workforce program that receives candidate placements from the agency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    sectorCode: str(),
    registrationTimestamp: ts(),
    activeOpenings: int(),
    verifiedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule enforced by the Employment Agency Governor to ensure fair placement and worker protection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    enforcementTimestamp: ts(),
    severityLevel: int(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchProposal = defineObject({
  apiName: "MatchProposal",
  displayName: "Match Proposal",
  pluralDisplayName: "Match Proposals",
  description: "An algorithmic or human-generated proposal linking a candidate to an employer opening based on skills, geography, and regulatory fit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matchScore: dbl(),
    proposedTimestamp: ts(),
    acceptedFlag: bool(),
    rationale: str(),
    geographicProximity: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCandidateIntakeRecord = defineLink({
  apiName: "candidateIntakeRecord",
  one: {
    object: objCandidateRecord,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "intakeCandidate",
      displayName: "intakeCandidate",
      pluralDisplayName: "intakeCandidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlacementCandidateLink = defineLink({
  apiName: "placementCandidateLink",
  one: {
    object: objPlacementAgreement,
    metadata: {
      apiName: "placedCandidates",
      displayName: "placedCandidates",
      pluralDisplayName: "placedCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCandidateRecord,
    metadata: {
      apiName: "placementAgreement",
      displayName: "placementAgreement",
      pluralDisplayName: "placementAgreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlacementEmployerLink = defineLink({
  apiName: "placementEmployerLink",
  one: {
    object: objPlacementAgreement,
    metadata: {
      apiName: "placements",
      displayName: "placements",
      pluralDisplayName: "placements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmployerOrganization,
    metadata: {
      apiName: "hostEmployer",
      displayName: "hostEmployer",
      pluralDisplayName: "hostEmployer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchProposalCandidateLink = defineLink({
  apiName: "matchProposalCandidateLink",
  one: {
    object: objMatchProposal,
    metadata: {
      apiName: "proposedMatches",
      displayName: "proposedMatches",
      pluralDisplayName: "proposedMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCandidateRecord,
    metadata: {
      apiName: "candidate",
      displayName: "candidate",
      pluralDisplayName: "candidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchProposalEmployerLink = defineLink({
  apiName: "matchProposalEmployerLink",
  one: {
    object: objMatchProposal,
    metadata: {
      apiName: "proposedMatchesViaMatchProposalEmployerLink",
      displayName: "proposedMatchesViaMatchProposalEmployerLink",
      pluralDisplayName: "proposedMatchesViaMatchProposalEmployerLink",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmployerOrganization,
    metadata: {
      apiName: "targetEmployer",
      displayName: "targetEmployer",
      pluralDisplayName: "targetEmployer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCandidateIntake = defineCreateObjectAction({
  objectType: objCandidateRecord,
  apiName: "register-candidate-intake",
  displayName: "Register Candidate Intake",
  description: "Creates a new candidate record from the intake form, triggering initial regulatory assessment scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "run-regulatory-assessment",
  displayName: "Run Regulatory Assessment",
  description: "Executes the governor domain checks for a candidate against a specific jurisdiction's anti-discrimination and work-authorization rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentTimestamp: reqTs(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeCandidateMatch = defineCreateObjectAction({
  objectType: objMatchProposal,
  apiName: "propose-candidate-match",
  displayName: "Propose Candidate Match",
  description: "Generates a match proposal linking a candidate to an employer opening based on skills, experience, and geographic proximity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matchScore: reqDbl(),
    proposedTimestamp: reqTs(),
    acceptedFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizePlacementAgreement = defineCreateObjectAction({
  objectType: objPlacementAgreement,
  apiName: "finalize-placement-agreement",
  displayName: "Finalize Placement Agreement",
  description: "Converts an accepted match proposal into a formal placement agreement between a candidate and employer organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agreementCode: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "enforce-governor-policy",
  displayName: "Enforce Governor Policy",
  description: "Applies or updates a governance policy rule across all active placements and candidate records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    enforcementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
