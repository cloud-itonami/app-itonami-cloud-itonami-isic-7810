import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCandidateIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFlag: {
      displayName: 'ActiveFlag';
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
    familyName: {
      displayName: 'FamilyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    givenName: {
      displayName: 'GivenName';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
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
    workAuthorizationStatus: {
      displayName: 'WorkAuthorizationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    yearsOfExperience: {
      displayName: 'YearsOfExperience';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Creates a new candidate record from the intake form, triggering initial regulatory assessment scheduling.
   */
  export interface Params {
    readonly activeFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly familyName: ActionParam.PrimitiveType<'string'>;

    readonly givenName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workAuthorizationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly yearsOfExperience?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new candidate record from the intake form, triggering initial regulatory assessment scheduling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCandidateIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCandidateIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new candidate record from the intake form, triggering initial regulatory assessment scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} familyName
 * @param {ActionParam.PrimitiveType<"string">} givenName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workAuthorizationStatus]
 * @param {ActionParam.PrimitiveType<"integer">} [yearsOfExperience]
 */
export interface registerCandidateIntake extends ActionDefinition<registerCandidateIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCandidateIntake';
    description: 'Creates a new candidate record from the intake form, triggering initial regulatory assessment scheduling.';
    displayName: 'Register Candidate Intake';
    modifiedEntities: {
      CandidateRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCandidateIntake.ParamsDefinition;
    rid: 'ri.action.register-candidate-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-candidate-intake';

    signatures: registerCandidateIntake.Signatures;
  };
  apiName: 'registerCandidateIntake';
  type: 'action';
  unsanitizedApiName: 'register-candidate-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCandidateIntake: registerCandidateIntake = {
  apiName: 'registerCandidateIntake',
  type: 'action',
  unsanitizedApiName: 'register-candidate-intake',
  osdkMetadata: $osdkMetadata,
};
