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

export const objPublishingHost = defineObject({
  apiName: "PublishingHost",
  displayName: "Publishing Host",
  pluralDisplayName: "Publishing Hosts",
  description: "A registered host that publishes content on the open web, identified by its domain and service scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostDomain: str(),
    serviceScope: str(),
    registrationTimestamp: ts(),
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

export const objSoftwareOffer = defineObject({
  apiName: "SoftwareOffer",
  displayName: "Software Offer",
  pluralDisplayName: "Software Offers",
  description: "A software offering that a publishing host provides, including its version and execution constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    offerName: str(),
    offerVersion: str(),
    isActive: bool(),
    lastModifiedTimestamp: ts(),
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

export const objCensusEntry = defineObject({
  apiName: "CensusEntry",
  displayName: "Census Entry",
  pluralDisplayName: "Census Entrys",
  description: "A snapshot record in the publishing census, capturing aggregate counts of hosts and offers at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    totalHostCount: int(),
    totalOfferCount: int(),
    coverageRatio: dbl(),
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

export const objUsageRecord = defineObject({
  apiName: "UsageRecord",
  displayName: "Usage Record",
  pluralDisplayName: "Usage Records",
  description: "A measurement of how a publishing host consumes or exercises a software offer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measurementTimestamp: ts(),
    requestCount: int(),
    errorRate: dbl(),
    isCompliant: bool(),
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

export const objServiceScope = defineObject({
  apiName: "ServiceScope",
  displayName: "Service Scope",
  pluralDisplayName: "Service Scopes",
  description: "A defined operational boundary within which publishing hosts and their offers are governed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scopeName: str(),
    scopeDescription: str(),
    isActive: bool(),
    createdTimestamp: ts(),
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

export const objRegisterPrincipal = defineObject({
  apiName: "RegisterPrincipal",
  displayName: "Register Principal",
  pluralDisplayName: "Register Principals",
  description: "An entity authorized to interact with the hanmoto register, identified by a principal token.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    principalLabel: str(),
    tokenDigest: str(),
    isRevoked: bool(),
    issuedTimestamp: ts(),
    revokedTimestamp: ts(),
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

export const linkHostPublishesOffer = defineLink({
  apiName: "hostPublishesOffer",
  one: {
    object: objPublishingHost,
    metadata: {
      apiName: "publishedOffers",
      displayName: "publishedOffers",
      pluralDisplayName: "publishedOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoftwareOffer,
    metadata: {
      apiName: "publishingHost",
      displayName: "publishingHost",
      pluralDisplayName: "publishingHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostMeasuredByUsage = defineLink({
  apiName: "hostMeasuredByUsage",
  one: {
    object: objPublishingHost,
    metadata: {
      apiName: "usageRecords",
      displayName: "usageRecords",
      pluralDisplayName: "usageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUsageRecord,
    metadata: {
      apiName: "measuredHost",
      displayName: "measuredHost",
      pluralDisplayName: "measuredHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfferTrackedInCensus = defineLink({
  apiName: "offerTrackedInCensus",
  one: {
    object: objSoftwareOffer,
    metadata: {
      apiName: "censusEntries",
      displayName: "censusEntries",
      pluralDisplayName: "censusEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCensusEntry,
    metadata: {
      apiName: "trackedOffer",
      displayName: "trackedOffer",
      pluralDisplayName: "trackedOffer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostGovernedByScope = defineLink({
  apiName: "hostGovernedByScope",
  one: {
    object: objPublishingHost,
    metadata: {
      apiName: "governedHosts",
      displayName: "governedHosts",
      pluralDisplayName: "governedHosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceScope,
    metadata: {
      apiName: "governingScope",
      displayName: "governingScope",
      pluralDisplayName: "governingScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPrincipalAuthorizesHost = defineLink({
  apiName: "principalAuthorizesHost",
  one: {
    object: objRegisterPrincipal,
    metadata: {
      apiName: "authorizedHosts",
      displayName: "authorizedHosts",
      pluralDisplayName: "authorizedHosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublishingHost,
    metadata: {
      apiName: "authorizingPrincipal",
      displayName: "authorizingPrincipal",
      pluralDisplayName: "authorizingPrincipal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hanmotoPublisherRegisterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hanmotoPublisherRegisterGovernedRecords",
      displayName: "hanmotoPublisherRegisterGovernedRecords",
      pluralDisplayName: "hanmotoPublisherRegisterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublishingHost,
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
  apiName: "hanmotoPublisherRegisterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hanmotoPublisherRegisterDomainItems",
      displayName: "hanmotoPublisherRegisterDomainItems",
      pluralDisplayName: "hanmotoPublisherRegisterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublishingHost,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPublishingHost = defineCreateObjectAction({
  objectType: objPublishingHost,
  apiName: "register-publishing-host",
  displayName: "Register Publishing Host",
  description: "Registers a new publishing host in the hanmoto register with its domain, service scope, and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostDomain: reqStr(),
    serviceScope: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Associates a software offer with a publishing host, establishing the host's capability to serve that offer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offerName: reqStr(),
    offerVersion: reqStr(),
    isActive: reqBool(),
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
  description: "Records a usage measurement for a publishing host's interaction with a software offer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measurementTimestamp: reqTs(),
    requestCount: reqInt(),
    errorRate: reqDbl(),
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
  description: "Compiles an aggregate census snapshot capturing host and offer counts at the current point in time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalHostCount: reqInt(),
    totalOfferCount: reqInt(),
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
  description: "Revokes a register principal's authentication token, preventing further authorized interactions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    principalLabel: reqStr(),
    tokenDigest: reqStr(),
    isRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
