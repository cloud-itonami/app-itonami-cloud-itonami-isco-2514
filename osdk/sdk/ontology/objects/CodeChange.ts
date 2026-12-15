import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RequirementTicket } from './RequirementTicket.js';
import type { TestRun } from './TestRun.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type { AdvisorOpinion } from './AdvisorOpinion.js';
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

export namespace CodeChange {
  export type PropertyKeys =
    | 'changeId'
    | 'commitSha'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'filesTouched'
    | 'governanceStatus'
    | 'isApproved'
    | 'opinionId'
    | 'runId'
    | 'submittedAt'
    | 'summary'
    | 'ticketId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly basisTicket: $SingleLinkAccessor<RequirementTicket>;
    readonly decision: $SingleLinkAccessor<GovernorDecision>;
    readonly evidenceRun: $SingleLinkAccessor<TestRun>;
    readonly opinion: $SingleLinkAccessor<AdvisorOpinion>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChangeId'
     */
    readonly changeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommitSha'
     */
    readonly commitSha: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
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
     *   display name: 'FilesTouched'
     */
    readonly filesTouched: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpinionId'
     */
    readonly opinionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Summary'
     */
    readonly summary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TicketId'
     */
    readonly ticketId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CodeChange, CodeChange.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CodeChange.Props = keyof CodeChange.Props,
  > = $Osdk.Instance<CodeChange, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CodeChange.Props = keyof CodeChange.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CodeChange extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CodeChange';
  primaryKeyApiName: 'changeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CodeChange.ObjectSet;
    props: CodeChange.Props;
    linksType: CodeChange.Links;
    strictProps: CodeChange.StrictProps;
    requiredProps: 'changeId';
    apiName: 'CodeChange';
    description: 'A submitted code change that must cite a registered requirement ticket and commit-scoped test evidence before it can be committed.';
    displayName: 'Code Change';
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
      basisTicket: $ObjectMetadata.Link<RequirementTicket, false>;
      decision: $ObjectMetadata.Link<GovernorDecision, false>;
      evidenceRun: $ObjectMetadata.Link<TestRun, false>;
      opinion: $ObjectMetadata.Link<AdvisorOpinion, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'changeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChangeId'
       */
      changeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitSha'
       */
      commitSha: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FilesTouched'
       */
      filesTouched: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpinionId'
       */
      opinionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Summary'
       */
      summary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TicketId'
       */
      ticketId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CodeChange';
    status: 'ACTIVE';
    titleProperty: 'changeId';
    type: 'object';
    visibility: undefined;
  };
}

export const CodeChange = {
  type: 'object',
  apiName: 'CodeChange',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'changeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CodeChange',
  },
} satisfies CodeChange & { internalDoNotUseMetadata: { rid: string } } as CodeChange;
