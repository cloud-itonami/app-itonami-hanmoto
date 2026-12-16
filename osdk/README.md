<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hanmoto — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hanmoto-v1`
- **Display Name**: Hanmoto Publisher Register
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hanmotoPublisherRegisterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hanmotoPublisherRegisterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PublishingHost` (PK: `entityId`) — A registered host that publishes content on the open web, identified by its domain and service scope.
- `SoftwareOffer` (PK: `entityId`) — A software offering that a publishing host provides, including its version and execution constraints.
- `CensusEntry` (PK: `entityId`) — A snapshot record in the publishing census, capturing aggregate counts of hosts and offers at a point in time.
- `UsageRecord` (PK: `entityId`) — A measurement of how a publishing host consumes or exercises a software offer.
- `ServiceScope` (PK: `entityId`) — A defined operational boundary within which publishing hosts and their offers are governed.
- `RegisterPrincipal` (PK: `entityId`) — An entity authorized to interact with the hanmoto register, identified by a principal token.
