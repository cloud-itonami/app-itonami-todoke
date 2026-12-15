export const REPO_FULL_NAME = "cloud-itonami/app-itonami-todoke" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-todoke-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.todokelastmiledelivery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTodoke" as const;
export const ONTOLOGY_DISPLAY_NAME = "Todoke Last-Mile Delivery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the autonomous curb-to-door delivery actor covering delivery jobs, last-mile routes, handoff proofs, safety alerts, and mission completion records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/todoke-last-mile-delivery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeliveryJob": "jobId",
  "LastMileRoute": "routeId",
  "HandoffProof": "proofId",
  "SafetyAlert": "alertId",
  "MissionCompleteRecord": "recordId",
  "FleetActor": "actorId"
} as const;
export const ACTION_BINDINGS = {
  "create-delivery-job": {
    "objectType": "DeliveryJob",
    "primaryKey": "jobId"
  },
  "sequence-route": {
    "objectType": "LastMileRoute",
    "primaryKey": "routeId"
  },
  "record-handoff-proof": {
    "objectType": "HandoffProof",
    "primaryKey": "proofId"
  },
  "raise-safety-alert": {
    "objectType": "SafetyAlert",
    "primaryKey": "alertId"
  },
  "close-mission-record": {
    "objectType": "MissionCompleteRecord",
    "primaryKey": "recordId"
  },
  "register-fleet-actor": {
    "objectType": "FleetActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
