export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hanmoto" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hanmoto-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hanmotopublisherregister" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHanmoto" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hanmoto Publisher Register" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the hanmoto (版元) register of publishing hosts — which organisations publish on the open web, on what software, and at what scale." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ServiceScope": "entityId",
  "SoftwareOffer": "entityId",
  "UsageRecord": "entityId",
  "CensusEntry": "entityId",
  "RegisterPrincipal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-publishing-host": {
    "objectType": "PublishingHost",
    "primaryKey": "entityId"
  },
  "revoke-principal-token": {
    "objectType": "RegisterPrincipal",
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
  "bind-offer-to-host": {
    "objectType": "SoftwareOffer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
