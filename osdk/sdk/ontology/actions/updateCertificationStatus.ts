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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificateNumber: {
      displayName: 'CertificateNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificationBody: {
      displayName: 'CertificationBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationStandard: {
      displayName: 'CertificationStandard';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationStatus: {
      displayName: 'CertificationStatus';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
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
  };

  /**
   * Advances or revokes the certification status of a regulatory record (e.g. PSE, FCC Part 15, CE, FIDO L1).
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificateNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificationBody: ActionParam.PrimitiveType<'string'>;

    readonly certificationStandard: ActionParam.PrimitiveType<'string'>;

    readonly certificationStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances or revokes the certification status of a regulatory record (e.g. PSE, FCC Part 15, CE, FIDO L1).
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
 * Advances or revokes the certification status of a regulatory record (e.g. PSE, FCC Part 15, CE, FIDO L1).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [certificateNumber]
 * @param {ActionParam.PrimitiveType<"string">} certificationBody
 * @param {ActionParam.PrimitiveType<"string">} certificationStandard
 * @param {ActionParam.PrimitiveType<"string">} certificationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCertificationStatus extends ActionDefinition<updateCertificationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCertificationStatus';
    description: 'Advances or revokes the certification status of a regulatory record (e.g. PSE, FCC Part 15, CE, FIDO L1).';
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
