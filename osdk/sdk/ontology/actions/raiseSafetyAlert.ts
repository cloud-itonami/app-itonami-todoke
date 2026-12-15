import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace raiseSafetyAlert {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alertId: {
      displayName: 'AlertId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    alertMessage: {
      displayName: 'AlertMessage';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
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
   * Raises a safety alert during autonomous delivery operations.
   */
  export interface Params {
    readonly alertId: ActionParam.PrimitiveType<'string'>;

    readonly alertMessage: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly raisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raises a safety alert during autonomous delivery operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: raiseSafetyAlert.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<raiseSafetyAlert.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raises a safety alert during autonomous delivery operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alertId
 * @param {ActionParam.PrimitiveType<"string">} alertMessage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolved
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [raisedAt]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface raiseSafetyAlert extends ActionDefinition<raiseSafetyAlert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'raiseSafetyAlert';
    description: 'Raises a safety alert during autonomous delivery operations.';
    displayName: 'Raise Safety Alert';
    modifiedEntities: {
      SafetyAlert: {
        created: true;
        modified: false;
      };
    };
    parameters: raiseSafetyAlert.ParamsDefinition;
    rid: 'ri.action.raise-safety-alert';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'raise-safety-alert';

    signatures: raiseSafetyAlert.Signatures;
  };
  apiName: 'raiseSafetyAlert';
  type: 'action';
  unsanitizedApiName: 'raise-safety-alert';
  osdkMetadata: typeof $osdkMetadata;
}

export const raiseSafetyAlert: raiseSafetyAlert = {
  apiName: 'raiseSafetyAlert',
  type: 'action',
  unsanitizedApiName: 'raise-safety-alert',
  osdkMetadata: $osdkMetadata,
};
