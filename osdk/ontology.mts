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
  description: "Common governed interface for cloud-itonami/app-itonami-hanmoto under ADR-2608130100 and ADR-0093.",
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

export const objPublishingHost = defineObject({
  apiName: "PublishingHost",
  displayName: "Publishing Host",
  pluralDisplayName: "Publishing Hosts",
  description: "An organisation that publishes content on the open web, tracked as a resident record in the hanmoto register.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostDomain: str(),
    organisationName: str(),
    isicCode: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceScope = defineObject({
  apiName: "ServiceScope",
  displayName: "Service Scope",
  pluralDisplayName: "Service Scopes",
  description: "A declared scope of service under which a publishing host operates, used for access control and capability binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scopeKey: str(),
    scopeDescription: str(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoftwareOffer = defineObject({
  apiName: "SoftwareOffer",
  displayName: "Software Offer",
  pluralDisplayName: "Software Offers",
  description: "A software offering or platform capability that a publishing host provides, used to characterise what software the host runs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    offerName: str(),
    offerVersion: str(),
    licenseType: str(),
    releaseTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUsageRecord = defineObject({
  apiName: "UsageRecord",
  displayName: "Usage Record",
  pluralDisplayName: "Usage Records",
  description: "A measured usage event or aggregate for a publishing host, capturing scale and activity metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    measurementTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCensusEntry = defineObject({
  apiName: "CensusEntry",
  displayName: "Census Entry",
  pluralDisplayName: "Census Entrys",
  description: "A periodic census snapshot of the publishing host register, capturing aggregate state at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    censusDate: ts(),
    totalHosts: int(),
    activeHosts: int(),
    censusNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegisterPrincipal = defineObject({
  apiName: "RegisterPrincipal",
  displayName: "Register Principal",
  pluralDisplayName: "Register Principals",
  description: "An authenticated principal (actor or operator) authorised to interact with the hanmoto register, identified by cryptographic token.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    principalLabel: str(),
    tokenFingerprint: str(),
    issuedTimestamp: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostOperatesUnderScope = defineLink({
  apiName: "hostOperatesUnderScope",
  one: {
    object: objPublishingHost,
    metadata: {
      apiName: "hostRecords",
      displayName: "hostRecords",
      pluralDisplayName: "hostRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceScope,
    metadata: {
      apiName: "scopeRecord",
      displayName: "scopeRecord",
      pluralDisplayName: "scopeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostProvidesOffer = defineLink({
  apiName: "hostProvidesOffer",
  one: {
    object: objPublishingHost,
    metadata: {
      apiName: "hostRecordsViaHostProvidesOffer",
      displayName: "hostRecordsViaHostProvidesOffer",
      pluralDisplayName: "hostRecordsViaHostProvidesOffer",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoftwareOffer,
    metadata: {
      apiName: "offerRecord",
      displayName: "offerRecord",
      pluralDisplayName: "offerRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostAccumulatesUsage = defineLink({
  apiName: "hostAccumulatesUsage",
  one: {
    object: objPublishingHost,
    metadata: {
      apiName: "hostRecordsViaHostAccumulatesUsage",
      displayName: "hostRecordsViaHostAccumulatesUsage",
      pluralDisplayName: "hostRecordsViaHostAccumulatesUsage",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUsageRecord,
    metadata: {
      apiName: "usageRecord",
      displayName: "usageRecord",
      pluralDisplayName: "usageRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCensusCoversHost = defineLink({
  apiName: "censusCoversHost",
  one: {
    object: objCensusEntry,
    metadata: {
      apiName: "censusEntries",
      displayName: "censusEntries",
      pluralDisplayName: "censusEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublishingHost,
    metadata: {
      apiName: "hostRecord",
      displayName: "hostRecord",
      pluralDisplayName: "hostRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPrincipalAuthorisesHost = defineLink({
  apiName: "principalAuthorisesHost",
  one: {
    object: objRegisterPrincipal,
    metadata: {
      apiName: "principalRecords",
      displayName: "principalRecords",
      pluralDisplayName: "principalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublishingHost,
    metadata: {
      apiName: "hostRecordRef5",
      displayName: "hostRecordRef5",
      pluralDisplayName: "hostRecordRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPublishingHost = defineCreateObjectAction({
  objectType: objPublishingHost,
  apiName: "register-publishing-host",
  displayName: "Register Publishing Host",
  description: "Create or update a publishing host record in the hanmoto register, validating the ISIC code and domain format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostDomain: reqStr(),
    organisationName: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokePrincipalToken = defineCreateObjectAction({
  objectType: objRegisterPrincipal,
  apiName: "revoke-principal-token",
  displayName: "Revoke Principal Token",
  description: "Mark a register principal as revoked, invalidating their biscuit-sec token for further register interactions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    principalLabel: reqStr(),
    tokenFingerprint: reqStr(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordUsageMeasurement = defineCreateObjectAction({
  objectType: objUsageRecord,
  apiName: "record-usage-measurement",
  displayName: "Record Usage Measurement",
  description: "Log a new usage measurement against a publishing host, capturing metric name, value, and verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    measurementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileCensusSnapshot = defineCreateObjectAction({
  objectType: objCensusEntry,
  apiName: "compile-census-snapshot",
  displayName: "Compile Census Snapshot",
  description: "Generate a new census entry by aggregating current host counts and activity from the register.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    censusDate: reqTs(),
    totalHosts: reqInt(),
    activeHosts: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBindOfferToHost = defineCreateObjectAction({
  objectType: objSoftwareOffer,
  apiName: "bind-offer-to-host",
  displayName: "Bind Offer to Host",
  description: "Associate a software offer with a publishing host, characterising what software the host runs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offerName: reqStr(),
    offerVersion: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
