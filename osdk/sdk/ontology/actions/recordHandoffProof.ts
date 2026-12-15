import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHandoffProof {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    proofId: {
      displayName: 'ProofId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofTimestamp: {
      displayName: 'ProofTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recipientVerified: {
      displayName: 'RecipientVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signatureHash: {
      displayName: 'SignatureHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stateMachineState: {
      displayName: 'StateMachineState';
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
   * Records a cryptographic handoff proof confirming door delivery completion.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proofId: ActionParam.PrimitiveType<'string'>;

    readonly proofTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly recipientVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureHash: ActionParam.PrimitiveType<'string'>;

    readonly stateMachineState?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a cryptographic handoff proof confirming door delivery completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHandoffProof.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHandoffProof.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a cryptographic handoff proof confirming door delivery completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proofId
 * @param {ActionParam.PrimitiveType<"timestamp">} proofTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} recipientVerified
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"string">} signatureHash
 * @param {ActionParam.PrimitiveType<"string">} [stateMachineState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHandoffProof extends ActionDefinition<recordHandoffProof.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHandoffProof';
    description: 'Records a cryptographic handoff proof confirming door delivery completion.';
    displayName: 'Record Handoff Proof';
    modifiedEntities: {
      HandoffProof: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHandoffProof.ParamsDefinition;
    rid: 'ri.action.record-handoff-proof';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-handoff-proof';

    signatures: recordHandoffProof.Signatures;
  };
  apiName: 'recordHandoffProof';
  type: 'action';
  unsanitizedApiName: 'record-handoff-proof';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHandoffProof: recordHandoffProof = {
  apiName: 'recordHandoffProof',
  type: 'action',
  unsanitizedApiName: 'record-handoff-proof',
  osdkMetadata: $osdkMetadata,
};
