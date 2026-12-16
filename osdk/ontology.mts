import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFleetActor = defineObject({
  apiName: "FleetActor",
  displayName: "Fleet Actor",
  pluralDisplayName: "Fleet Actors",
  description: "An autonomous delivery actor registered in the todoke fleet, identified by a DID and operating under the no-gig governance model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    actorName: str(),
    registrationTimestamp: ts(),
    isOperational: bool(),
    maxSpeedKph: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryJob = defineObject({
  apiName: "DeliveryJob",
  displayName: "Delivery Job",
  pluralDisplayName: "Delivery Jobs",
  description: "A parcel delivery assignment from the curb to the recipient's door, governed by the no-gig fulfilment charter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobStatus: str(),
    originAddress: str(),
    destinationAddress: str(),
    parcelWeightKg: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLastMileRoute = defineObject({
  apiName: "LastMileRoute",
  displayName: "Last-Mile Route",
  pluralDisplayName: "Last-Mile Routes",
  description: "A sequenced route plan for a delivery job covering the final one-mile leg from curb to door.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeStatus: str(),
    stopCount: int(),
    estimatedDurationMin: int(),
    sequencedAt: ts(),
    isEgressPermitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHandoffProof = defineObject({
  apiName: "HandoffProof",
  displayName: "Handoff Proof",
  pluralDisplayName: "Handoff Proofs",
  description: "A cryptographic proof of successful parcel handoff at the recipient's door, recorded by the handoff_proof cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proofDigest: str(),
    proofTimestamp: ts(),
    recipientSignatureHash: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAlert = defineObject({
  apiName: "SafetyAlert",
  displayName: "Safety Alert",
  pluralDisplayName: "Safety Alerts",
  description: "A safety event raised during autonomous delivery operations, triggering governance review and potential mission abort.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertSeverity: str(),
    alertMessage: str(),
    raisedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMissionCompleteRecord = defineObject({
  apiName: "MissionCompleteRecord",
  displayName: "Mission Complete Record",
  pluralDisplayName: "Mission Complete Records",
  description: "A terminal record for a completed delivery mission, capturing outcome, displacement dividend allocation, and charter gate passage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionOutcome: str(),
    completedAt: ts(),
    displacementDividend: dbl(),
    charterGatePassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToActor = defineLink({
  apiName: "assignedToActor",
  one: {
    object: objDeliveryJob,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetActor,
    metadata: {
      apiName: "assignedJob",
      displayName: "assignedJob",
      pluralDisplayName: "assignedJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoversRoute = defineLink({
  apiName: "coversRoute",
  one: {
    object: objDeliveryJob,
    metadata: {
      apiName: "coveredRoutes",
      displayName: "coveredRoutes",
      pluralDisplayName: "coveredRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLastMileRoute,
    metadata: {
      apiName: "coveringJob",
      displayName: "coveringJob",
      pluralDisplayName: "coveringJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesHandoffProof = defineLink({
  apiName: "producesHandoffProof",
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
      apiName: "producingRoute",
      displayName: "producingRoute",
      pluralDisplayName: "producingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggeredSafetyAlert = defineLink({
  apiName: "triggeredSafetyAlert",
  one: {
    object: objFleetActor,
    metadata: {
      apiName: "triggeredAlerts",
      displayName: "triggeredAlerts",
      pluralDisplayName: "triggeredAlerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAlert,
    metadata: {
      apiName: "triggeringActor",
      displayName: "triggeringActor",
      pluralDisplayName: "triggeringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcludesWithRecord = defineLink({
  apiName: "concludesWithRecord",
  one: {
    object: objDeliveryJob,
    metadata: {
      apiName: "concludingRecords",
      displayName: "concludingRecords",
      pluralDisplayName: "concludingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionCompleteRecord,
    metadata: {
      apiName: "concludingJob",
      displayName: "concludingJob",
      pluralDisplayName: "concludingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "todokeLastMileDeliveryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "todokeLastMileDeliveryGovernedRecords",
      displayName: "todokeLastMileDeliveryGovernedRecords",
      pluralDisplayName: "todokeLastMileDeliveryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetActor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "todokeLastMileDeliveryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "todokeLastMileDeliveryDomainItems",
      displayName: "todokeLastMileDeliveryDomainItems",
      pluralDisplayName: "todokeLastMileDeliveryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFleetActor = defineCreateObjectAction({
  objectType: objFleetActor,
  apiName: "register-fleet-actor",
  displayName: "Register Fleet Actor",
  description: "Registers a new autonomous delivery actor into the todoke fleet with DID binding and operational clearance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    actorName: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateDeliveryJob = defineCreateObjectAction({
  objectType: objDeliveryJob,
  apiName: "create-delivery-job",
  displayName: "Create Delivery Job",
  description: "Creates a new curb-to-door delivery job with origin, destination, and parcel specifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    originAddress: reqStr(),
    destinationAddress: reqStr(),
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
  description: "Invokes the route_sequencing cell to compute and lock an optimal stop sequence for a delivery route.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeStatus: reqStr(),
    stopCount: reqInt(),
    estimatedDurationMin: reqInt(),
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
  description: "Records a cryptographic handoff proof at the recipient's door via the handoff_proof cell state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proofDigest: reqStr(),
    proofTimestamp: reqTs(),
    recipientSignatureHash: reqStr(),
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
  description: "Raises a safety alert during active delivery operations, triggering governance review and potential mission abort.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertSeverity: reqStr(),
    alertMessage: reqStr(),
    raisedAt: reqTs(),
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
  description: "Finalizes a completed delivery mission, computing displacement dividend and verifying charter gate passage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionOutcome: reqStr(),
    completedAt: reqTs(),
    displacementDividend: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
