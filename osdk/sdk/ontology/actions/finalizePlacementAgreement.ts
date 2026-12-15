import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizePlacementAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementCode: {
      displayName: 'AgreementCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceVerified: {
      displayName: 'ComplianceVerified';
      multiplicity: false;
      nullable: true;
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
    endTimestamp: {
      displayName: 'EndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hourlyRate: {
      displayName: 'HourlyRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    startTimestamp: {
      displayName: 'StartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Converts an accepted match proposal into a formal placement agreement between a candidate and employer organization.
   */
  export interface Params {
    readonly agreementCode: ActionParam.PrimitiveType<'string'>;

    readonly complianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hourlyRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Converts an accepted match proposal into a formal placement agreement between a candidate and employer organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizePlacementAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizePlacementAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Converts an accepted match proposal into a formal placement agreement between a candidate and employer organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agreementCode
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endTimestamp
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [hourlyRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizePlacementAgreement extends ActionDefinition<finalizePlacementAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizePlacementAgreement';
    description: 'Converts an accepted match proposal into a formal placement agreement between a candidate and employer organization.';
    displayName: 'Finalize Placement Agreement';
    modifiedEntities: {
      PlacementAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizePlacementAgreement.ParamsDefinition;
    rid: 'ri.action.finalize-placement-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-placement-agreement';

    signatures: finalizePlacementAgreement.Signatures;
  };
  apiName: 'finalizePlacementAgreement';
  type: 'action';
  unsanitizedApiName: 'finalize-placement-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizePlacementAgreement: finalizePlacementAgreement = {
  apiName: 'finalizePlacementAgreement',
  type: 'action',
  unsanitizedApiName: 'finalize-placement-agreement',
  osdkMetadata: $osdkMetadata,
};
