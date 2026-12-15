import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createDeliveryJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    curbOrigin: {
      displayName: 'CurbOrigin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    doorDestination: {
      displayName: 'DoorDestination';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadClass: {
      displayName: 'PayloadClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientConsent: {
      displayName: 'RecipientConsent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates a new delivery job record with curb origin, door destination, and recipient consent.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly curbOrigin: ActionParam.PrimitiveType<'string'>;

    readonly doorDestination: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly payloadClass: ActionParam.PrimitiveType<'string'>;

    readonly recipientConsent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new delivery job record with curb origin, door destination, and recipient consent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createDeliveryJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createDeliveryJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new delivery job record with curb origin, door destination, and recipient consent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} curbOrigin
 * @param {ActionParam.PrimitiveType<"string">} doorDestination
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} payloadClass
 * @param {ActionParam.PrimitiveType<"boolean">} [recipientConsent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createDeliveryJob extends ActionDefinition<createDeliveryJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createDeliveryJob';
    description: 'Creates a new delivery job record with curb origin, door destination, and recipient consent.';
    displayName: 'Create Delivery Job';
    modifiedEntities: {
      DeliveryJob: {
        created: true;
        modified: false;
      };
    };
    parameters: createDeliveryJob.ParamsDefinition;
    rid: 'ri.action.create-delivery-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-delivery-job';

    signatures: createDeliveryJob.Signatures;
  };
  apiName: 'createDeliveryJob';
  type: 'action';
  unsanitizedApiName: 'create-delivery-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const createDeliveryJob: createDeliveryJob = {
  apiName: 'createDeliveryJob',
  type: 'action',
  unsanitizedApiName: 'create-delivery-job',
  osdkMetadata: $osdkMetadata,
};
