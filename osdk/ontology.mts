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
  description: "Common governed interface for cloud-itonami/app-itonami-todoke under ADR-2608130100 and ADR-0093.",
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

export const objDeliveryJob = defineObject({
  apiName: "DeliveryJob",
  displayName: "Delivery Job",
  pluralDisplayName: "Delivery Jobs",
  description: "A parcel delivery request from curb origin to recipient door, carrying payload class and consent metadata.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    payloadClass: str(),
    curbOrigin: str(),
    doorDestination: str(),
    recipientConsent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLastMileRoute = defineObject({
  apiName: "LastMileRoute",
  displayName: "Last-Mile Route",
  pluralDisplayName: "Last-Mile Routes",
  description: "A sequenced route plan for a single delivery job covering curb-to-door traversal.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    sequenceOrder: int(),
    estimatedDurationMinutes: dbl(),
    waypointCount: int(),
    isActive: bool(),
    jobId: str(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHandoffProof = defineObject({
  apiName: "HandoffProof",
  displayName: "Handoff Proof",
  pluralDisplayName: "Handoff Proofs",
  description: "A cryptographic proof record confirming successful parcel handoff at the door.",
  primaryKeyPropertyApiName: "proofId",
  titlePropertyApiName: "proofId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proofId: str(),
    signatureHash: str(),
    recipientVerified: bool(),
    proofTimestamp: ts(),
    stateMachineState: str(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAlert = defineObject({
  apiName: "SafetyAlert",
  displayName: "Safety Alert",
  pluralDisplayName: "Safety Alerts",
  description: "An alert raised during autonomous delivery operations requiring attention or intervention.",
  primaryKeyPropertyApiName: "alertId",
  titlePropertyApiName: "alertId",
  implementsInterfaces: interfaceMapping,
  properties: {
    alertId: str(),
    severityLevel: str(),
    alertMessage: str(),
    isResolved: bool(),
    raisedAt: ts(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMissionCompleteRecord = defineObject({
  apiName: "MissionCompleteRecord",
  displayName: "Mission Complete Record",
  pluralDisplayName: "Mission Complete Records",
  description: "A terminal record documenting the completion of a delivery mission including outcome and telemetry summary.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    outcomeStatus: str(),
    totalDistanceMeters: dbl(),
    completedAt: ts(),
    telemetrySummary: str(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetActor = defineObject({
  apiName: "FleetActor",
  displayName: "Fleet Actor",
  pluralDisplayName: "Fleet Actors",
  description: "An autonomous delivery actor registered in the fleet for last-mile operations.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorDid: str(),
    maxSpeedKph: dbl(),
    isOperational: bool(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobAssignedRoute = defineLink({
  apiName: "jobAssignedRoute",
  one: {
    object: objDeliveryJob,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLastMileRoute,
    metadata: {
      apiName: "originatingJob",
      displayName: "originatingJob",
      pluralDisplayName: "originatingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkRouteProducedProof = defineLink({
  apiName: "routeProducedProof",
  one: {
    object: objLastMileRoute,
    metadata: {
      apiName: "producedProofs",
      displayName: "producedProofs",
      pluralDisplayName: "producedProofs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHandoffProof,
    metadata: {
      apiName: "originatingRoute",
      displayName: "originatingRoute",
      pluralDisplayName: "originatingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkJobRaisedAlert = defineLink({
  apiName: "jobRaisedAlert",
  one: {
    object: objDeliveryJob,
    metadata: {
      apiName: "raisedAlerts",
      displayName: "raisedAlerts",
      pluralDisplayName: "raisedAlerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAlert,
    metadata: {
      apiName: "originatingJob",
      displayName: "originatingJob",
      pluralDisplayName: "originatingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobCompletedRecord = defineLink({
  apiName: "jobCompletedRecord",
  one: {
    object: objDeliveryJob,
    metadata: {
      apiName: "completedRecords",
      displayName: "completedRecords",
      pluralDisplayName: "completedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionCompleteRecord,
    metadata: {
      apiName: "originatingJob",
      displayName: "originatingJob",
      pluralDisplayName: "originatingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkActorOperatesRoute = defineLink({
  apiName: "actorOperatesRoute",
  one: {
    object: objFleetActor,
    metadata: {
      apiName: "operatedRoutes",
      displayName: "operatedRoutes",
      pluralDisplayName: "operatedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLastMileRoute,
    metadata: {
      apiName: "operatingActor",
      displayName: "operatingActor",
      pluralDisplayName: "operatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const actionCreateDeliveryJob = defineCreateObjectAction({
  objectType: objDeliveryJob,
  apiName: "create-delivery-job",
  displayName: "Create Delivery Job",
  description: "Creates a new delivery job record with curb origin, door destination, and recipient consent.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    payloadClass: reqStr(),
    curbOrigin: reqStr(),
    doorDestination: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSequenceRoute = defineCreateObjectAction({
  objectType: objLastMileRoute,
  apiName: "sequence-route",
  displayName: "Sequence Route",
  description: "Assigns a sequence order and activates a last-mile route for a delivery job.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    sequenceOrder: reqInt(),
    estimatedDurationMinutes: reqDbl(),
    waypointCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHandoffProof = defineCreateObjectAction({
  objectType: objHandoffProof,
  apiName: "record-handoff-proof",
  displayName: "Record Handoff Proof",
  description: "Records a cryptographic handoff proof confirming door delivery completion.",
  status: "active",
  parameterConfiguration: {
    proofId: reqStr(),
    signatureHash: reqStr(),
    recipientVerified: reqBool(),
    proofTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyAlert = defineCreateObjectAction({
  objectType: objSafetyAlert,
  apiName: "raise-safety-alert",
  displayName: "Raise Safety Alert",
  description: "Raises a safety alert during autonomous delivery operations.",
  status: "active",
  parameterConfiguration: {
    alertId: reqStr(),
    severityLevel: reqStr(),
    alertMessage: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseMissionRecord = defineCreateObjectAction({
  objectType: objMissionCompleteRecord,
  apiName: "close-mission-record",
  displayName: "Close Mission Record",
  description: "Finalizes a mission complete record with outcome status and telemetry summary.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    outcomeStatus: reqStr(),
    totalDistanceMeters: reqDbl(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterFleetActor = defineCreateObjectAction({
  objectType: objFleetActor,
  apiName: "register-fleet-actor",
  displayName: "Register Fleet Actor",
  description: "Registers a new autonomous delivery actor into the fleet with operational parameters.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorDid: reqStr(),
    maxSpeedKph: reqDbl(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
