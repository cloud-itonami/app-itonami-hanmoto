import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bindOfferToHost {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModifiedTimestamp: {
      displayName: 'LastModifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    offerName: {
      displayName: 'OfferName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    offerVersion: {
      displayName: 'OfferVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Associates a software offer with a publishing host, establishing the host's capability to serve that offer.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly offerName: ActionParam.PrimitiveType<'string'>;

    readonly offerVersion: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Associates a software offer with a publishing host, establishing the host's capability to serve that offer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bindOfferToHost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bindOfferToHost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Associates a software offer with a publishing host, establishing the host's capability to serve that offer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} offerName
 * @param {ActionParam.PrimitiveType<"string">} offerVersion
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bindOfferToHost extends ActionDefinition<bindOfferToHost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bindOfferToHost';
    description: "Associates a software offer with a publishing host, establishing the host's capability to serve that offer.";
    displayName: 'Bind Offer to Host';
    modifiedEntities: {
      SoftwareOffer: {
        created: true;
        modified: false;
      };
    };
    parameters: bindOfferToHost.ParamsDefinition;
    rid: 'ri.action.bind-offer-to-host';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bind-offer-to-host';

    signatures: bindOfferToHost.Signatures;
  };
  apiName: 'bindOfferToHost';
  type: 'action';
  unsanitizedApiName: 'bind-offer-to-host';
  osdkMetadata: typeof $osdkMetadata;
}

export const bindOfferToHost: bindOfferToHost = {
  apiName: 'bindOfferToHost',
  type: 'action',
  unsanitizedApiName: 'bind-offer-to-host',
  osdkMetadata: $osdkMetadata,
};
