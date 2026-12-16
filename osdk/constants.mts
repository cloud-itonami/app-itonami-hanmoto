export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hanmoto" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hanmoto-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hanmotopublisherregister" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHanmoto" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hanmoto Publisher Register" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology tracking which publishing hosts operate on the open web, what software they offer, and at what scale they are used." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hanmotoPublisherRegisterToRepositoryAnchor",
    "fromObject": "PublishingHost",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hanmotoPublisherRegisterToCanonicalParent",
    "fromObject": "PublishingHost",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/hanmoto-publisher-register-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PublishingHost": "entityId",
  "SoftwareOffer": "entityId",
  "CensusEntry": "entityId",
  "UsageRecord": "entityId",
  "ServiceScope": "entityId",
  "RegisterPrincipal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-publishing-host": {
    "objectType": "PublishingHost",
    "primaryKey": "entityId"
  },
  "bind-offer-to-host": {
    "objectType": "SoftwareOffer",
    "primaryKey": "entityId"
  },
  "record-usage-measurement": {
    "objectType": "UsageRecord",
    "primaryKey": "entityId"
  },
  "compile-census-snapshot": {
    "objectType": "CensusEntry",
    "primaryKey": "entityId"
  },
  "revoke-principal-token": {
    "objectType": "RegisterPrincipal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
