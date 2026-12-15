import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CodeChange } from './CodeChange.js';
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

export namespace AdvisorOpinion {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'opinionId'
    | 'recommendation'
    | 'riskScore'
    | 'suggestedFixes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly opinedChanges: CodeChange.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpinionId'
     */
    readonly opinionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Recommendation'
     */
    readonly recommendation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskScore'
     */
    readonly riskScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuggestedFixes'
     */
    readonly suggestedFixes: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AdvisorOpinion, AdvisorOpinion.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisorOpinion.Props = keyof AdvisorOpinion.Props,
  > = $Osdk.Instance<AdvisorOpinion, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisorOpinion.Props = keyof AdvisorOpinion.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdvisorOpinion extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdvisorOpinion';
  primaryKeyApiName: 'opinionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdvisorOpinion.ObjectSet;
    props: AdvisorOpinion.Props;
    linksType: AdvisorOpinion.Links;
    strictProps: AdvisorOpinion.StrictProps;
    requiredProps: 'opinionId';
    apiName: 'AdvisorOpinion';
    description: "The ApplicationsProgrammingAdvisor's assessment of a code change within the langgraph StateGraph pipeline.";
    displayName: 'Advisor Opinion';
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
      opinedChanges: $ObjectMetadata.Link<CodeChange, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'opinionId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpinionId'
       */
      opinionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Recommendation'
       */
      recommendation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskScore'
       */
      riskScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuggestedFixes'
       */
      suggestedFixes: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.AdvisorOpinion';
    status: 'ACTIVE';
    titleProperty: 'opinionId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdvisorOpinion = {
  type: 'object',
  apiName: 'AdvisorOpinion',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'opinionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdvisorOpinion',
  },
} satisfies AdvisorOpinion & { internalDoNotUseMetadata: { rid: string } } as AdvisorOpinion;
