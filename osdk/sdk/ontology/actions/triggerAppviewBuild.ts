import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerAppviewBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildStatus: {
      displayName: 'BuildStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentEnvironment: {
      displayName: 'DeploymentEnvironment';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isLive: {
      displayName: 'IsLive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    wasmModuleSizeBytes: {
      displayName: 'WasmModuleSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a WASM compilation and deployment pipeline for the appview Cloudflare Worker.
   */
  export interface Params {
    readonly buildStatus: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentEnvironment: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmModuleSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a WASM compilation and deployment pipeline for the appview Cloudflare Worker.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerAppviewBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerAppviewBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a WASM compilation and deployment pipeline for the appview Cloudflare Worker.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildStatus
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentEnvironment
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [wasmModuleSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface triggerAppviewBuild extends ActionDefinition<triggerAppviewBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerAppviewBuild';
    description: 'Initiates a WASM compilation and deployment pipeline for the appview Cloudflare Worker.';
    displayName: 'Trigger Appview Build';
    modifiedEntities: {
      AppviewDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerAppviewBuild.ParamsDefinition;
    rid: 'ri.action.trigger-appview-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-appview-build';

    signatures: triggerAppviewBuild.Signatures;
  };
  apiName: 'triggerAppviewBuild';
  type: 'action';
  unsanitizedApiName: 'trigger-appview-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerAppviewBuild: triggerAppviewBuild = {
  apiName: 'triggerAppviewBuild',
  type: 'action',
  unsanitizedApiName: 'trigger-appview-build',
  osdkMetadata: $osdkMetadata,
};
