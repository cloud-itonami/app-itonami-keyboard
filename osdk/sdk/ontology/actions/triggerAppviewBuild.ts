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
    buildToolchain: {
      displayName: 'BuildToolchain';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDeployedUpstream: {
      displayName: 'IsDeployedUpstream';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastBuildTimestamp: {
      displayName: 'LastBuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetPlatform: {
      displayName: 'TargetPlatform';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new build event for the appview deployment, updating the last build timestamp and build status.
   */
  export interface Params {
    readonly buildToolchain: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployedUpstream?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastBuildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetPlatform: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new build event for the appview deployment, updating the last build timestamp and build status.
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
 * Record a new build event for the appview deployment, updating the last build timestamp and build status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildToolchain
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployedUpstream]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBuildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} targetPlatform
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface triggerAppviewBuild extends ActionDefinition<triggerAppviewBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerAppviewBuild';
    description: 'Record a new build event for the appview deployment, updating the last build timestamp and build status.';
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
