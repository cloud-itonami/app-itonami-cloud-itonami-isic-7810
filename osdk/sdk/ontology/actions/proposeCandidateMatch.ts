import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeCandidateMatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptedFlag: {
      displayName: 'AcceptedFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    geographicProximity: {
      displayName: 'GeographicProximity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matchScore: {
      displayName: 'MatchScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedTimestamp: {
      displayName: 'ProposedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generates a match proposal linking a candidate to an employer opening based on skills, experience, and geographic proximity.
   */
  export interface Params {
    readonly acceptedFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geographicProximity?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matchScore: ActionParam.PrimitiveType<'double'>;

    readonly proposedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a match proposal linking a candidate to an employer opening based on skills, experience, and geographic proximity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeCandidateMatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeCandidateMatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a match proposal linking a candidate to an employer opening based on skills, experience, and geographic proximity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} acceptedFlag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [geographicProximity]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} matchScore
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeCandidateMatch extends ActionDefinition<proposeCandidateMatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeCandidateMatch';
    description: 'Generates a match proposal linking a candidate to an employer opening based on skills, experience, and geographic proximity.';
    displayName: 'Propose Candidate Match';
    modifiedEntities: {
      MatchProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeCandidateMatch.ParamsDefinition;
    rid: 'ri.action.propose-candidate-match';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-candidate-match';

    signatures: proposeCandidateMatch.Signatures;
  };
  apiName: 'proposeCandidateMatch';
  type: 'action';
  unsanitizedApiName: 'propose-candidate-match';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeCandidateMatch: proposeCandidateMatch = {
  apiName: 'proposeCandidateMatch',
  type: 'action',
  unsanitizedApiName: 'propose-candidate-match',
  osdkMetadata: $osdkMetadata,
};
