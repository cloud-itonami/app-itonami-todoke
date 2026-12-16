export const REPO_FULL_NAME = "cloud-itonami/app-itonami-todoke" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-todoke-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.todokelastmiledelivery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTodoke" as const;
export const ONTOLOGY_DISPLAY_NAME = "Todoke Last-Mile Delivery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the autonomous curb-to-door delivery tier covering fleet actors, delivery jobs, last-mile routes, handoff proofs, safety alerts, and mission completion records." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "todokeLastMileDeliveryToRepositoryAnchor",
    "fromObject": "FleetActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "todokeLastMileDeliveryToCanonicalParent",
    "fromObject": "FleetActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/todoke-last-mile-delivery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FleetActor": "entityId",
  "DeliveryJob": "entityId",
  "LastMileRoute": "entityId",
  "HandoffProof": "entityId",
  "SafetyAlert": "entityId",
  "MissionCompleteRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-fleet-actor": {
    "objectType": "FleetActor",
    "primaryKey": "entityId"
  },
  "create-delivery-job": {
    "objectType": "DeliveryJob",
    "primaryKey": "entityId"
  },
  "sequence-route": {
    "objectType": "LastMileRoute",
    "primaryKey": "entityId"
  },
  "record-handoff-proof": {
    "objectType": "HandoffProof",
    "primaryKey": "entityId"
  },
  "raise-safety-alert": {
    "objectType": "SafetyAlert",
    "primaryKey": "entityId"
  },
  "close-mission-record": {
    "objectType": "MissionCompleteRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
