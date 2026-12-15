export const REPO_FULL_NAME = "cloud-itonami/app-itonami-keyboard" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-keyboard-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kbsplitergonomicdesign" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKeyboard" as const;
export const ONTOLOGY_DISPLAY_NAME = "KB-SPLIT Ergonomic Split Keyboard Design Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the KB-SPLIT ergonomic dual-body split keyboard product design, covering design artifacts, hardware components, certification records, manufacturing processes, and the appview deployment" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kb-split-ergonomic-design-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignDocument": "entityId",
  "HardwareComponent": "entityId",
  "CertificationRecord": "entityId",
  "ManufacturingProcess": "entityId",
  "AppviewDeployment": "entityId",
  "ProductSku": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-design-document": {
    "objectType": "DesignDocument",
    "primaryKey": "entityId"
  },
  "update-certification-status": {
    "objectType": "CertificationRecord",
    "primaryKey": "entityId"
  },
  "record-manufacturing-yield": {
    "objectType": "ManufacturingProcess",
    "primaryKey": "entityId"
  },
  "activate-product-sku": {
    "objectType": "ProductSku",
    "primaryKey": "entityId"
  },
  "trigger-appview-build": {
    "objectType": "AppviewDeployment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
