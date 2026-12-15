import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateProductSku {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    breakEvenUnits: {
      displayName: 'BreakEvenUnits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    layoutVariant: {
      displayName: 'LayoutVariant';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retailPriceYen: {
      displayName: 'RetailPriceYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    skuCode: {
      displayName: 'SkuCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a product SKU as available for order, validating that all required certifications are in certified status.
   */
  export interface Params {
    readonly breakEvenUnits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly layoutVariant: ActionParam.PrimitiveType<'string'>;

    readonly retailPriceYen: ActionParam.PrimitiveType<'double'>;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a product SKU as available for order, validating that all required certifications are in certified status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateProductSku.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateProductSku.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a product SKU as available for order, validating that all required certifications are in certified status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [breakEvenUnits]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"string">} layoutVariant
 * @param {ActionParam.PrimitiveType<"double">} retailPriceYen
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateProductSku extends ActionDefinition<activateProductSku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateProductSku';
    description: 'Mark a product SKU as available for order, validating that all required certifications are in certified status.';
    displayName: 'Activate Product SKU';
    modifiedEntities: {
      ProductSku: {
        created: true;
        modified: false;
      };
    };
    parameters: activateProductSku.ParamsDefinition;
    rid: 'ri.action.activate-product-sku';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-product-sku';

    signatures: activateProductSku.Signatures;
  };
  apiName: 'activateProductSku';
  type: 'action';
  unsanitizedApiName: 'activate-product-sku';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateProductSku: activateProductSku = {
  apiName: 'activateProductSku',
  type: 'action',
  unsanitizedApiName: 'activate-product-sku',
  osdkMetadata: $osdkMetadata,
};
