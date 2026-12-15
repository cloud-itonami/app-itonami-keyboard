import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordManufacturingYield {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedCycleTimeSeconds: {
      displayName: 'EstimatedCycleTimeSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isQualityGate: {
      displayName: 'IsQualityGate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    processName: {
      displayName: 'ProcessName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    yieldRate: {
      displayName: 'YieldRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Update the yield rate and cycle time for a manufacturing process step based on production run data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCycleTimeSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualityGate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly processName: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldRate?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the yield rate and cycle time for a manufacturing process step based on production run data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordManufacturingYield.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordManufacturingYield.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the yield rate and cycle time for a manufacturing process step based on production run data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedCycleTimeSeconds
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualityGate]
 * @param {ActionParam.PrimitiveType<"string">} processName
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [yieldRate]
 */
export interface recordManufacturingYield extends ActionDefinition<recordManufacturingYield.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordManufacturingYield';
    description: 'Update the yield rate and cycle time for a manufacturing process step based on production run data.';
    displayName: 'Record Manufacturing Yield';
    modifiedEntities: {
      ManufacturingProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: recordManufacturingYield.ParamsDefinition;
    rid: 'ri.action.record-manufacturing-yield';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-manufacturing-yield';

    signatures: recordManufacturingYield.Signatures;
  };
  apiName: 'recordManufacturingYield';
  type: 'action';
  unsanitizedApiName: 'record-manufacturing-yield';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordManufacturingYield: recordManufacturingYield = {
  apiName: 'recordManufacturingYield',
  type: 'action',
  unsanitizedApiName: 'record-manufacturing-yield',
  osdkMetadata: $osdkMetadata,
};
