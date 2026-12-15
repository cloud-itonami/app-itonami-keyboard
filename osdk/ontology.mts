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
  description: "Common governed interface for cloud-itonami/app-itonami-keyboard under ADR-2608130100 and ADR-0093.",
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

export const objDesignDocument = defineObject({
  apiName: "DesignDocument",
  displayName: "Design Document",
  pluralDisplayName: "Design Documents",
  description: "A canonical design artifact such as the ergonomic split keyboard design spec or an ADR, stored as a markdown or EDN file in the repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentPath: str(),
    title: str(),
    lineCount: int(),
    isCanonical: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHardwareComponent = defineObject({
  apiName: "HardwareComponent",
  displayName: "Hardware Component",
  pluralDisplayName: "Hardware Components",
  description: "A physical component or sub-assembly referenced in the BOM (Bill of Materials) of the KB-SPLIT keyboard, including switches, controllers, and structural parts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    category: str(),
    unitCostYen: dbl(),
    quantityPerUnit: int(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationRecord = defineObject({
  apiName: "CertificationRecord",
  displayName: "Certification Record",
  pluralDisplayName: "Certification Records",
  description: "A regulatory or standards certification applicable to the KB-SPLIT product, such as PSE, FCC Part 15, CE, or FIDO Alliance Level 1.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificationStandard: str(),
    issuingBody: str(),
    status: str(),
    certifiedDate: ts(),
    appliesToProduct: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingProcess = defineObject({
  apiName: "ManufacturingProcess",
  displayName: "Manufacturing Process",
  pluralDisplayName: "Manufacturing Processes",
  description: "A step in the manufacturing workflow for the KB-SPLIT keyboard, from PCB assembly through final quality inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    sequenceOrder: int(),
    estimatedCycleTimeSeconds: int(),
    yieldRate: dbl(),
    isQualityGate: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewDeployment = defineObject({
  apiName: "AppviewDeployment",
  displayName: "Appview Deployment",
  pluralDisplayName: "Appview Deployments",
  description: "The Cloudflare Worker-based appview surface that serves the KB-SPLIT keyboard UI and MCP router, built with shadow-cljs, reagent, and kotoba-ui targeting WASM.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    buildToolchain: str(),
    targetPlatform: str(),
    isDeployedUpstream: bool(),
    lastBuildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductSku = defineObject({
  apiName: "ProductSku",
  displayName: "Product SKU",
  pluralDisplayName: "Product SKUs",
  description: "A stock-keeping unit entry for the KB-SPLIT keyboard, encoding variant information such as layout, switch type, and certification scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    layoutVariant: str(),
    retailPriceYen: dbl(),
    breakEvenUnits: int(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignDocumentCoversComponent = defineLink({
  apiName: "designDocumentCoversComponent",
  one: {
    object: objDesignDocument,
    metadata: {
      apiName: "coveredComponents",
      displayName: "coveredComponents",
      pluralDisplayName: "coveredComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHardwareComponent,
    metadata: {
      apiName: "coveringDocuments",
      displayName: "coveringDocuments",
      pluralDisplayName: "coveringDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHardwareComponentRequiresCertification = defineLink({
  apiName: "hardwareComponentRequiresCertification",
  one: {
    object: objHardwareComponent,
    metadata: {
      apiName: "requiredCertifications",
      displayName: "requiredCertifications",
      pluralDisplayName: "requiredCertifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationRecord,
    metadata: {
      apiName: "applicableComponents",
      displayName: "applicableComponents",
      pluralDisplayName: "applicableComponents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManufacturingProcessUsesComponent = defineLink({
  apiName: "manufacturingProcessUsesComponent",
  one: {
    object: objManufacturingProcess,
    metadata: {
      apiName: "consumedComponents",
      displayName: "consumedComponents",
      pluralDisplayName: "consumedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHardwareComponent,
    metadata: {
      apiName: "producingProcesses",
      displayName: "producingProcesses",
      pluralDisplayName: "producingProcesses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductSkuDerivedFromDesign = defineLink({
  apiName: "productSkuDerivedFromDesign",
  one: {
    object: objProductSku,
    metadata: {
      apiName: "sourceDesignDocuments",
      displayName: "sourceDesignDocuments",
      pluralDisplayName: "sourceDesignDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignDocument,
    metadata: {
      apiName: "derivedSkus",
      displayName: "derivedSkus",
      pluralDisplayName: "derivedSkus",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewDeploymentServesProduct = defineLink({
  apiName: "appviewDeploymentServesProduct",
  one: {
    object: objAppviewDeployment,
    metadata: {
      apiName: "displayedSkus",
      displayName: "displayedSkus",
      pluralDisplayName: "displayedSkus",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSku,
    metadata: {
      apiName: "servingDeployments",
      displayName: "servingDeployments",
      pluralDisplayName: "servingDeployments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDesignDocument = defineCreateObjectAction({
  objectType: objDesignDocument,
  apiName: "register-design-document",
  displayName: "Register Design Document",
  description: "Register a new canonical design document (spec, ADR, or operator guide) into the KB-SPLIT design ontology with path, title, and canonical flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentPath: reqStr(),
    title: reqStr(),
    lineCount: reqInt(),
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
  description: "Transition a certification record between planned, in-progress, certified, or expired states, recording the certified date when applicable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificationStandard: reqStr(),
    issuingBody: reqStr(),
    status: reqStr(),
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
  description: "Update the yield rate and cycle time for a manufacturing process step based on production run data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processName: reqStr(),
    sequenceOrder: reqInt(),
    estimatedCycleTimeSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateProductSku = defineCreateObjectAction({
  objectType: objProductSku,
  apiName: "activate-product-sku",
  displayName: "Activate Product SKU",
  description: "Mark a product SKU as available for order, validating that all required certifications are in certified status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    layoutVariant: reqStr(),
    retailPriceYen: reqDbl(),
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
  description: "Record a new build event for the appview deployment, updating the last build timestamp and build status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    buildToolchain: reqStr(),
    targetPlatform: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
