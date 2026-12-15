import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LastMileRoute } from './LastMileRoute.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HandoffProof {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'proofId'
    | 'proofTimestamp'
    | 'recipientVerified'
    | 'routeId'
    | 'signatureHash'
    | 'stateMachineState'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly originatingRoute: $SingleLinkAccessor<LastMileRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProofId'
     */
    readonly proofId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProofTimestamp'
     */
    readonly proofTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientVerified'
     */
    readonly recipientVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureHash'
     */
    readonly signatureHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StateMachineState'
     */
    readonly stateMachineState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HandoffProof, HandoffProof.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HandoffProof.Props = keyof HandoffProof.Props,
  > = $Osdk.Instance<HandoffProof, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HandoffProof.Props = keyof HandoffProof.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HandoffProof extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HandoffProof';
  primaryKeyApiName: 'proofId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HandoffProof.ObjectSet;
    props: HandoffProof.Props;
    linksType: HandoffProof.Links;
    strictProps: HandoffProof.StrictProps;
    requiredProps: 'proofId';
    apiName: 'HandoffProof';
    description: 'A cryptographic proof record confirming successful parcel handoff at the door.';
    displayName: 'Handoff Proof';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      originatingRoute: $ObjectMetadata.Link<LastMileRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proofId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProofId'
       */
      proofId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProofTimestamp'
       */
      proofTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientVerified'
       */
      recipientVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureHash'
       */
      signatureHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StateMachineState'
       */
      stateMachineState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HandoffProof';
    status: 'ACTIVE';
    titleProperty: 'proofId';
    type: 'object';
    visibility: undefined;
  };
}

export const HandoffProof = {
  type: 'object',
  apiName: 'HandoffProof',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proofId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HandoffProof',
  },
} satisfies HandoffProof & { internalDoNotUseMetadata: { rid: string } } as HandoffProof;
