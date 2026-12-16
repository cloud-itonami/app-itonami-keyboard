export const REPO_FULL_NAME = "cloud-itonami/app-itonami-keyboard" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-keyboard-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kbsplitergonomicdesign" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKeyboard" as const;
export const ONTOLOGY_DISPLAY_NAME = "KB-SPLIT Ergonomic Split Keyboard Design Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing the product design, certification, manufacturing, and deployment lifecycle of the KB-SPLIT ergonomic dual-body split keyboard with FIDO2 authentication." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kbSplitErgonomicDesignToRepositoryAnchor",
    "fromObject": "ProductSku",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kbSplitErgonomicDesignToCanonicalParent",
    "fromObject": "ProductSku",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/kb-split-ergonomic-design-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductSku": "entityId",
  "HardwareComponent": "entityId",
  "CertificationRecord": "entityId",
  "ManufacturingProcess": "entityId",
  "DesignDocument": "entityId",
  "AppviewDeployment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-product-sku": {
    "objectType": "ProductSku",
    "primaryKey": "entityId"
  },
  "record-manufacturing-yield": {
    "objectType": "ManufacturingProcess",
    "primaryKey": "entityId"
  },
  "register-design-document": {
    "objectType": "DesignDocument",
    "primaryKey": "entityId"
  },
  "trigger-appview-build": {
    "objectType": "AppviewDeployment",
    "primaryKey": "entityId"
  },
  "update-certification-status": {
    "objectType": "CertificationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
