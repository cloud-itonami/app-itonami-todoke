import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFleetActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorDid: {
      displayName: 'ActorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorId: {
      displayName: 'ActorId';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastActiveAt: {
      displayName: 'LastActiveAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxSpeedKph: {
      displayName: 'MaxSpeedKph';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Registers a new autonomous delivery actor into the fleet with operational parameters.
   */
  export interface Params {
    readonly actorDid: ActionParam.PrimitiveType<'string'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastActiveAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxSpeedKph: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new autonomous delivery actor into the fleet with operational parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFleetActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFleetActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new autonomous delivery actor into the fleet with operational parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorDid
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActiveAt]
 * @param {ActionParam.PrimitiveType<"double">} maxSpeedKph
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFleetActor extends ActionDefinition<registerFleetActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFleetActor';
    description: 'Registers a new autonomous delivery actor into the fleet with operational parameters.';
    displayName: 'Register Fleet Actor';
    modifiedEntities: {
      FleetActor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFleetActor.ParamsDefinition;
    rid: 'ri.action.register-fleet-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-fleet-actor';

    signatures: registerFleetActor.Signatures;
  };
  apiName: 'registerFleetActor';
  type: 'action';
  unsanitizedApiName: 'register-fleet-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFleetActor: registerFleetActor = {
  apiName: 'registerFleetActor',
  type: 'action',
  unsanitizedApiName: 'register-fleet-actor',
  osdkMetadata: $osdkMetadata,
};
