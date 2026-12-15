import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileCensusSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeHosts: {
      displayName: 'ActiveHosts';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    censusDate: {
      displayName: 'CensusDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    censusNotes: {
      displayName: 'CensusNotes';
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
    totalHosts: {
      displayName: 'TotalHosts';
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
  };

  /**
   * Generate a new census entry by aggregating current host counts and activity from the register.
   */
  export interface Params {
    readonly activeHosts: ActionParam.PrimitiveType<'integer'>;

    readonly censusDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly censusNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalHosts: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a new census entry by aggregating current host counts and activity from the register.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileCensusSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileCensusSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a new census entry by aggregating current host counts and activity from the register.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeHosts
 * @param {ActionParam.PrimitiveType<"timestamp">} censusDate
 * @param {ActionParam.PrimitiveType<"string">} [censusNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} totalHosts
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileCensusSnapshot extends ActionDefinition<compileCensusSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileCensusSnapshot';
    description: 'Generate a new census entry by aggregating current host counts and activity from the register.';
    displayName: 'Compile Census Snapshot';
    modifiedEntities: {
      CensusEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: compileCensusSnapshot.ParamsDefinition;
    rid: 'ri.action.compile-census-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-census-snapshot';

    signatures: compileCensusSnapshot.Signatures;
  };
  apiName: 'compileCensusSnapshot';
  type: 'action';
  unsanitizedApiName: 'compile-census-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileCensusSnapshot: compileCensusSnapshot = {
  apiName: 'compileCensusSnapshot',
  type: 'action',
  unsanitizedApiName: 'compile-census-snapshot',
  osdkMetadata: $osdkMetadata,
};
