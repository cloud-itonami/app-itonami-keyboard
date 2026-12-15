import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DesignDocument } from './DesignDocument.js';
import type { CertificationRecord } from './CertificationRecord.js';
import type { ManufacturingProcess } from './ManufacturingProcess.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HardwareComponent {
  export type PropertyKeys =
    | 'category'
    | 'componentName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCertified'
    | 'quantityPerUnit'
    | 'unitCostYen'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveringDocuments: $SingleLinkAccessor<DesignDocument>;
    readonly producingProcesses: $SingleLinkAccessor<ManufacturingProcess>;
    readonly requiredCertifications: CertificationRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComponentName'
     */
    readonly componentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCertified'
     */
    readonly isCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityPerUnit'
     */
    readonly quantityPerUnit: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitCostYen'
     */
    readonly unitCostYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HardwareComponent, HardwareComponent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HardwareComponent.Props = keyof HardwareComponent.Props,
  > = $Osdk.Instance<HardwareComponent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HardwareComponent.Props = keyof HardwareComponent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HardwareComponent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HardwareComponent';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HardwareComponent.ObjectSet;
    props: HardwareComponent.Props;
    linksType: HardwareComponent.Links;
    strictProps: HardwareComponent.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HardwareComponent';
    description: 'A physical component or sub-assembly referenced in the BOM (Bill of Materials) of the KB-SPLIT keyboard, including switches, controllers, and structural parts.';
    displayName: 'Hardware Component';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coveringDocuments: $ObjectMetadata.Link<DesignDocument, false>;
      producingProcesses: $ObjectMetadata.Link<ManufacturingProcess, false>;
      requiredCertifications: $ObjectMetadata.Link<CertificationRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComponentName'
       */
      componentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCertified'
       */
      isCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityPerUnit'
       */
      quantityPerUnit: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitCostYen'
       */
      unitCostYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HardwareComponent';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HardwareComponent = {
  type: 'object',
  apiName: 'HardwareComponent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HardwareComponent',
  },
} satisfies HardwareComponent & { internalDoNotUseMetadata: { rid: string } } as HardwareComponent;
