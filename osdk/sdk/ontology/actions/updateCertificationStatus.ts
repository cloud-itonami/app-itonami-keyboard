import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCertificationStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliesToProduct: {
      displayName: 'AppliesToProduct';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certificationStandard: {
      displayName: 'CertificationStandard';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certifiedDate: {
      displayName: 'CertifiedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    issuingBody: {
      displayName: 'IssuingBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Transition a certification record between planned, in-progress, certified, or expired states, recording the certified date when applicable.
   */
  export interface Params {
    readonly appliesToProduct?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certificationStandard: ActionParam.PrimitiveType<'string'>;

    readonly certifiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingBody: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a certification record between planned, in-progress, certified, or expired states, recording the certified date when applicable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCertificationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCertificationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a certification record between planned, in-progress, certified, or expired states, recording the certified date when applicable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [appliesToProduct]
 * @param {ActionParam.PrimitiveType<"string">} certificationStandard
 * @param {ActionParam.PrimitiveType<"timestamp">} [certifiedDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issuingBody
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCertificationStatus extends ActionDefinition<updateCertificationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCertificationStatus';
    description: 'Transition a certification record between planned, in-progress, certified, or expired states, recording the certified date when applicable.';
    displayName: 'Update Certification Status';
    modifiedEntities: {
      CertificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCertificationStatus.ParamsDefinition;
    rid: 'ri.action.update-certification-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-certification-status';

    signatures: updateCertificationStatus.Signatures;
  };
  apiName: 'updateCertificationStatus';
  type: 'action';
  unsanitizedApiName: 'update-certification-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCertificationStatus: updateCertificationStatus = {
  apiName: 'updateCertificationStatus',
  type: 'action',
  unsanitizedApiName: 'update-certification-status',
  osdkMetadata: $osdkMetadata,
};
