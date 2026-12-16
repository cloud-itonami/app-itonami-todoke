<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-todoke — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-todoke-v1`
- **Display Name**: Todoke Last-Mile Delivery Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `todokeLastMileDeliveryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `todokeLastMileDeliveryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FleetActor` (PK: `entityId`) — An autonomous delivery actor registered in the todoke fleet, identified by a DID and operating under the no-gig governance model.
- `DeliveryJob` (PK: `entityId`) — A parcel delivery assignment from the curb to the recipient's door, governed by the no-gig fulfilment charter.
- `LastMileRoute` (PK: `entityId`) — A sequenced route plan for a delivery job covering the final one-mile leg from curb to door.
- `HandoffProof` (PK: `entityId`) — A cryptographic proof of successful parcel handoff at the recipient's door, recorded by the handoff_proof cell.
- `SafetyAlert` (PK: `entityId`) — A safety event raised during autonomous delivery operations, triggering governance review and potential mission abort.
- `MissionCompleteRecord` (PK: `entityId`) — A terminal record for a completed delivery mission, capturing outcome, displacement dividend allocation, and charter gate passage.
