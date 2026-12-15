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
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    releaseTimestamp: {
      displayName: 'ReleaseTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Associate a software offer with a publishing host, characterising what software the host runs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly offerName: ActionParam.PrimitiveType<'string'>;

    readonly offerVersion: ActionParam.PrimitiveType<'string'>;

    readonly releaseTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Associate a software offer with a publishing host, characterising what software the host runs.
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
 * Associate a software offer with a publishing host, characterising what software the host runs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"string">} offerName
 * @param {ActionParam.PrimitiveType<"string">} offerVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [releaseTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bindOfferToHost extends ActionDefinition<bindOfferToHost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bindOfferToHost';
    description: 'Associate a software offer with a publishing host, characterising what software the host runs.';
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
