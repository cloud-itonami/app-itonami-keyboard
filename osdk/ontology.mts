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

export const objProductSku = defineObject({
  apiName: "ProductSku",
  displayName: "Product SKU",
  pluralDisplayName: "Product SKUs",
  description: "A stock-keeping unit representing a sellable configuration of the KB-SPLIT keyboard, including layout variant, switch type, and certification scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    layoutVariant: str(),
    switchType: str(),
    unitCostYen: dbl(),
    retailPriceYen: dbl(),
    isDiscontinued: bool(),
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

export const objHardwareComponent = defineObject({
  apiName: "HardwareComponent",
  displayName: "Hardware Component",
  pluralDisplayName: "Hardware Components",
  description: "An individual BOM line item — a physical part used in the KB-SPLIT assembly, such as a microcontroller, switch, or PCB.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentPartNumber: str(),
    componentCategory: str(),
    unitCostYen: dbl(),
    leadTimeDays: int(),
    isCriticalPath: bool(),
    lastUpdated: ts(),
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

export const objCertificationRecord = defineObject({
  apiName: "CertificationRecord",
  displayName: "Certification Record",
  pluralDisplayName: "Certification Records",
  description: "A regulatory or standards-body certification (PSE, FCC Part 15, CE, FIDO Alliance L1) associated with a product SKU.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificationBody: str(),
    certificationStandard: str(),
    certificationStatus: str(),
    certificateNumber: str(),
    issuedAt: ts(),
    expiresAt: ts(),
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

export const objManufacturingProcess = defineObject({
  apiName: "ManufacturingProcess",
  displayName: "Manufacturing Process",
  pluralDisplayName: "Manufacturing Processes",
  description: "A discrete stage in the KB-SPLIT production line, from PCB reflow through final assembly and quality inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processStage: str(),
    cycleTimeSeconds: int(),
    yieldRatePercent: dbl(),
    isAutomated: bool(),
    lastUpdated: ts(),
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

export const objDesignDocument = defineObject({
  apiName: "DesignDocument",
  displayName: "Design Document",
  pluralDisplayName: "Design Documents",
  description: "An authoritative design artifact — mechanism diagrams, USB topology specs, BOM sheets, or ergonomic split layout specifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    documentType: str(),
    documentPath: str(),
    revisionNumber: int(),
    isAuthoritative: bool(),
    lastUpdated: ts(),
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

export const objAppviewDeployment = defineObject({
  apiName: "AppviewDeployment",
  displayName: "Appview Deployment",
  pluralDisplayName: "Appview Deployments",
  description: "A deployed Cloudflare Worker instance serving the KB-SPLIT appview UI (shadow-cljs + reagent + kotoba-ui) with MCP router relay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    deploymentEnvironment: str(),
    buildStatus: str(),
    wasmModuleSizeBytes: int(),
    isLive: bool(),
    lastUpdated: ts(),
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

export const linkSkuHasComponent = defineLink({
  apiName: "skuHasComponent",
  one: {
    object: objProductSku,
    metadata: {
      apiName: "sku",
      displayName: "sku",
      pluralDisplayName: "sku",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHardwareComponent,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSkuCertifiedBy = defineLink({
  apiName: "skuCertifiedBy",
  one: {
    object: objProductSku,
    metadata: {
      apiName: "skuViaSkuCertifiedBy",
      displayName: "skuViaSkuCertifiedBy",
      pluralDisplayName: "skuViaSkuCertifiedBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationRecord,
    metadata: {
      apiName: "certifications",
      displayName: "certifications",
      pluralDisplayName: "certifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSkuProducedVia = defineLink({
  apiName: "skuProducedVia",
  one: {
    object: objProductSku,
    metadata: {
      apiName: "skuViaSkuProducedVia",
      displayName: "skuViaSkuProducedVia",
      pluralDisplayName: "skuViaSkuProducedVia",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingProcess,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignDocumentCoversSku = defineLink({
  apiName: "designDocumentCoversSku",
  one: {
    object: objDesignDocument,
    metadata: {
      apiName: "document",
      displayName: "document",
      pluralDisplayName: "document",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSku,
    metadata: {
      apiName: "coveredSkus",
      displayName: "coveredSkus",
      pluralDisplayName: "coveredSkus",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewDeploymentServesSku = defineLink({
  apiName: "appviewDeploymentServesSku",
  one: {
    object: objAppviewDeployment,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSku,
    metadata: {
      apiName: "servedSkus",
      displayName: "servedSkus",
      pluralDisplayName: "servedSkus",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kbSplitErgonomicDesignToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kbSplitErgonomicDesignGovernedRecords",
      displayName: "kbSplitErgonomicDesignGovernedRecords",
      pluralDisplayName: "kbSplitErgonomicDesignGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSku,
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
  apiName: "kbSplitErgonomicDesignToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kbSplitErgonomicDesignDomainItems",
      displayName: "kbSplitErgonomicDesignDomainItems",
      pluralDisplayName: "kbSplitErgonomicDesignDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSku,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateProductSku = defineCreateObjectAction({
  objectType: objProductSku,
  apiName: "activate-product-sku",
  displayName: "Activate Product SKU",
  description: "Transitions a ProductSku from draft to active status, enabling order intake and manufacturing scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    layoutVariant: reqStr(),
    switchType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordManufacturingYield = defineCreateObjectAction({
  objectType: objManufacturingProcess,
  apiName: "record-manufacturing-yield",
  displayName: "Record Manufacturing Yield",
  description: "Appends a yield measurement to a ManufacturingProcess stage, updating the observed yieldRatePercent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processStage: reqStr(),
    cycleTimeSeconds: reqInt(),
    yieldRatePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDesignDocument = defineCreateObjectAction({
  objectType: objDesignDocument,
  apiName: "register-design-document",
  displayName: "Register Design Document",
  description: "Registers a new or revised design document into the ontology, linking it to the authoritative design canon.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    documentType: reqStr(),
    documentPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerAppviewBuild = defineCreateObjectAction({
  objectType: objAppviewDeployment,
  apiName: "trigger-appview-build",
  displayName: "Trigger Appview Build",
  description: "Initiates a WASM compilation and deployment pipeline for the appview Cloudflare Worker.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    deploymentEnvironment: reqStr(),
    buildStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCertificationStatus = defineCreateObjectAction({
  objectType: objCertificationRecord,
  apiName: "update-certification-status",
  displayName: "Update Certification Status",
  description: "Advances or revokes the certification status of a regulatory record (e.g. PSE, FCC Part 15, CE, FIDO L1).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificationBody: reqStr(),
    certificationStandard: reqStr(),
    certificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
