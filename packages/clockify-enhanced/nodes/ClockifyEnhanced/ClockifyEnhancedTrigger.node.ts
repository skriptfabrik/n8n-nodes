import { components } from '../../types/api';
import {
  clockifyApiRequest,
  clockifyApiRequestAllItems,
} from './GenericFunctions';
import type {
  IDataObject,
  IHookFunctions,
  ILoadOptionsFunctions,
  INodePropertyOptions,
  INodeType,
  INodeTypeDescription,
  IWebhookFunctions,
  IWebhookResponseData,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

export type Workspace = components['schemas']['WorkspaceDtoV1'];
export type Webhook = components['schemas']['WebhookDtoV1'];
export type WebhookCreate = components['schemas']['CreateWebhookRequestV1'];
export type Webhooks = components['schemas']['WebhooksDtoV1'];

export interface StaticData extends IDataObject {
  webhookAuthToken?: string;
  webhookId?: string;
}

export enum WebhookEvent {
  APPROVAL_REQUEST_STATUS_UPDATED = 'APPROVAL_REQUEST_STATUS_UPDATED',
  ASSIGNMENT_CREATED = 'ASSIGNMENT_CREATED',
  ASSIGNMENT_DELETED = 'ASSIGNMENT_DELETED',
  ASSIGNMENT_PUBLISHED = 'ASSIGNMENT_PUBLISHED',
  ASSIGNMENT_UPDATED = 'ASSIGNMENT_UPDATED',
  BALANCE_UPDATED = 'BALANCE_UPDATED',
  BILLABLE_RATE_UPDATED = 'BILLABLE_RATE_UPDATED',
  CLIENT_DELETED = 'CLIENT_DELETED',
  CLIENT_UPDATED = 'CLIENT_UPDATED',
  COST_RATE_UPDATED = 'COST_RATE_UPDATED',
  EXPENSE_CREATED = 'EXPENSE_CREATED',
  EXPENSE_DELETED = 'EXPENSE_DELETED',
  EXPENSE_RESTORED = 'EXPENSE_RESTORED',
  EXPENSE_UPDATED = 'EXPENSE_UPDATED',
  INVOICE_UPDATED = 'INVOICE_UPDATED',
  LIMITED_USERS_ADDED_TO_WORKSPACE = 'LIMITED_USERS_ADDED_TO_WORKSPACE',
  NEW_APPROVAL_REQUEST = 'NEW_APPROVAL_REQUEST',
  NEW_CLIENT = 'NEW_CLIENT',
  NEW_INVOICE = 'NEW_INVOICE',
  NEW_PROJECT = 'NEW_PROJECT',
  NEW_TAG = 'NEW_TAG',
  NEW_TASK = 'NEW_TASK',
  NEW_TIMER_STARTED = 'NEW_TIMER_STARTED',
  NEW_TIME_ENTRY = 'NEW_TIME_ENTRY',
  PROJECT_DELETED = 'PROJECT_DELETED',
  PROJECT_UPDATED = 'PROJECT_UPDATED',
  TAG_DELETED = 'TAG_DELETED',
  TAG_UPDATED = 'TAG_UPDATED',
  TASK_DELETED = 'TASK_DELETED',
  TASK_UPDATED = 'TASK_UPDATED',
  TIMER_STOPPED = 'TIMER_STOPPED',
  TIME_ENTRY_DELETED = 'TIME_ENTRY_DELETED',
  TIME_ENTRY_RESTORED = 'TIME_ENTRY_RESTORED',
  TIME_ENTRY_SPLIT = 'TIME_ENTRY_SPLIT',
  TIME_ENTRY_UPDATED = 'TIME_ENTRY_UPDATED',
  TIME_OFF_REQUESTED = 'TIME_OFF_REQUESTED',
  TIME_OFF_REQUEST_APPROVED = 'TIME_OFF_REQUEST_APPROVED',
  TIME_OFF_REQUEST_REJECTED = 'TIME_OFF_REQUEST_REJECTED',
  TIME_OFF_REQUEST_STARTED = 'TIME_OFF_REQUEST_STARTED',
  TIME_OFF_REQUEST_UPDATED = 'TIME_OFF_REQUEST_UPDATED',
  TIME_OFF_REQUEST_WITHDRAWN = 'TIME_OFF_REQUEST_WITHDRAWN',
  USERS_INVITED_TO_WORKSPACE = 'USERS_INVITED_TO_WORKSPACE',
  USER_ACTIVATED_ON_WORKSPACE = 'USER_ACTIVATED_ON_WORKSPACE',
  USER_DEACTIVATED_ON_WORKSPACE = 'USER_DEACTIVATED_ON_WORKSPACE',
  USER_DELETED_FROM_WORKSPACE = 'USER_DELETED_FROM_WORKSPACE',
  USER_EMAIL_CHANGED = 'USER_EMAIL_CHANGED',
  USER_GROUP_CREATED = 'USER_GROUP_CREATED',
  USER_GROUP_DELETED = 'USER_GROUP_DELETED',
  USER_GROUP_UPDATED = 'USER_GROUP_UPDATED',
  USER_JOINED_WORKSPACE = 'USER_JOINED_WORKSPACE',
  USER_UPDATED = 'USER_UPDATED',
}

export class ClockifyEnhancedTrigger implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Clockify Enhanced Trigger',
    name: 'clockifyEnhancedTrigger',
    icon: {
      dark: 'file:../../icons/Clockify.dark.svg',
      light: 'file:../../icons/Clockify.light.svg',
    },
    group: ['trigger'],
    version: 1,
    subtitle: '={{$parameter["name"]}}',
    description: 'Listen to Clockify events',
    defaults: {
      name: 'Clockify Enhanced Trigger',
    },
    inputs: [],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: 'clockifyEnhancedApi',
        required: true,
      },
    ],
    webhooks: [
      {
        name: 'default',
        httpMethod: 'POST',
        responseMode: 'onReceived',
        path: 'webhook',
      },
    ],
    properties: [
      {
        displayName: 'Workspace Name or ID',
        name: 'workspaceId',
        type: 'options',
        description:
          'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
        typeOptions: {
          loadOptionsMethod: 'listWorkspaces',
        },
        required: true,
        default: '',
      },
      {
        displayName: 'Webhook Name',
        name: 'name',
        type: 'string',
        required: true,
        default: '',
      },
      {
        displayName: 'Webhook Event',
        name: 'webhookEvent',
        type: 'options',
        options: [
          {
            name: 'Approval Request Status Updated',
            value: WebhookEvent.APPROVAL_REQUEST_STATUS_UPDATED,
          },
          {
            name: 'Assignment Created',
            value: WebhookEvent.ASSIGNMENT_CREATED,
          },
          {
            name: 'Assignment Deleted',
            value: WebhookEvent.ASSIGNMENT_DELETED,
          },
          {
            name: 'Assignment Published',
            value: WebhookEvent.ASSIGNMENT_PUBLISHED,
          },
          {
            name: 'Assignment Updated',
            value: WebhookEvent.ASSIGNMENT_UPDATED,
          },
          {
            name: 'Balance Updated',
            value: WebhookEvent.BALANCE_UPDATED,
          },
          {
            name: 'Billable Rate Updated',
            value: WebhookEvent.BILLABLE_RATE_UPDATED,
          },
          {
            name: 'Client Created',
            value: WebhookEvent.NEW_CLIENT,
          },
          {
            name: 'Client Deleted',
            value: WebhookEvent.CLIENT_DELETED,
          },
          {
            name: 'Client Updated',
            value: WebhookEvent.CLIENT_UPDATED,
          },
          {
            name: 'Cost Rate Updated',
            value: WebhookEvent.COST_RATE_UPDATED,
          },
          {
            name: 'Expense Created',
            value: WebhookEvent.EXPENSE_CREATED,
          },
          {
            name: 'Expense Deleted',
            value: WebhookEvent.EXPENSE_DELETED,
          },
          {
            name: 'Expense Restored',
            value: WebhookEvent.EXPENSE_RESTORED,
          },
          {
            name: 'Expense Updated',
            value: WebhookEvent.EXPENSE_UPDATED,
          },
          {
            name: 'Invoice Created',
            value: WebhookEvent.NEW_INVOICE,
          },
          {
            name: 'Invoice Updated',
            value: WebhookEvent.INVOICE_UPDATED,
          },
          {
            name: 'Limited Users Added to Workspace',
            value: WebhookEvent.LIMITED_USERS_ADDED_TO_WORKSPACE,
          },
          {
            name: 'New Approval Request',
            value: WebhookEvent.NEW_APPROVAL_REQUEST,
          },
          {
            name: 'Project Created',
            value: WebhookEvent.NEW_PROJECT,
          },
          {
            name: 'Project Deleted',
            value: WebhookEvent.PROJECT_DELETED,
          },
          {
            name: 'Project Updated',
            value: WebhookEvent.PROJECT_UPDATED,
          },
          {
            name: 'Tag Created',
            value: WebhookEvent.NEW_TAG,
          },
          {
            name: 'Tag Deleted',
            value: WebhookEvent.TAG_DELETED,
          },
          {
            name: 'Tag Updated',
            value: WebhookEvent.TAG_UPDATED,
          },
          {
            name: 'Task Created',
            value: WebhookEvent.NEW_TASK,
          },
          {
            name: 'Task Deleted',
            value: WebhookEvent.TASK_DELETED,
          },
          {
            name: 'Task Updated',
            value: WebhookEvent.TASK_UPDATED,
          },
          {
            name: 'Time Entry Created',
            value: WebhookEvent.NEW_TIME_ENTRY,
          },
          {
            name: 'Time Entry Deleted',
            value: WebhookEvent.TIME_ENTRY_DELETED,
          },
          {
            name: 'Time Entry Restored',
            value: WebhookEvent.TIME_ENTRY_RESTORED,
          },
          {
            name: 'Time Entry Split',
            value: WebhookEvent.TIME_ENTRY_SPLIT,
          },
          {
            name: 'Time Entry Updated',
            value: WebhookEvent.TIME_ENTRY_UPDATED,
          },
          {
            name: 'Time Off Request Approved',
            value: WebhookEvent.TIME_OFF_REQUEST_APPROVED,
          },
          {
            name: 'Time Off Request Rejected',
            value: WebhookEvent.TIME_OFF_REQUEST_REJECTED,
          },
          {
            name: 'Time Off Request Started',
            value: WebhookEvent.TIME_OFF_REQUEST_STARTED,
          },
          {
            name: 'Time Off Request Updated',
            value: WebhookEvent.TIME_OFF_REQUEST_UPDATED,
          },
          {
            name: 'Time Off Request Withdrawn',
            value: WebhookEvent.TIME_OFF_REQUEST_WITHDRAWN,
          },
          {
            name: 'Time Off Requested',
            value: WebhookEvent.TIME_OFF_REQUESTED,
          },
          {
            name: 'Timer Started',
            value: WebhookEvent.NEW_TIMER_STARTED,
          },
          {
            name: 'Timer Stopped',
            value: WebhookEvent.TIMER_STOPPED,
          },
          {
            name: 'User Activated On Workspace',
            value: WebhookEvent.USER_ACTIVATED_ON_WORKSPACE,
          },
          {
            name: 'User Deactivated On Workspace',
            value: WebhookEvent.USER_DEACTIVATED_ON_WORKSPACE,
          },
          {
            name: 'User Deleted From Workspace',
            value: WebhookEvent.USER_DELETED_FROM_WORKSPACE,
          },
          {
            name: 'User Email Changed',
            value: WebhookEvent.USER_EMAIL_CHANGED,
          },
          {
            name: 'User Group Created',
            value: WebhookEvent.USER_GROUP_CREATED,
          },
          {
            name: 'User Group Deleted',
            value: WebhookEvent.USER_GROUP_DELETED,
          },
          {
            name: 'User Group Updated',
            value: WebhookEvent.USER_GROUP_UPDATED,
          },
          {
            name: 'User Joined Workspace',
            value: WebhookEvent.USER_JOINED_WORKSPACE,
          },
          {
            name: 'User Updated',
            value: WebhookEvent.USER_UPDATED,
          },
          {
            name: 'Users Invited to Workspace',
            value: WebhookEvent.USERS_INVITED_TO_WORKSPACE,
          },
        ],
        required: true,
        default: `${WebhookEvent.APPROVAL_REQUEST_STATUS_UPDATED}`,
      },
    ],
  };

  methods = {
    loadOptions: {
      async listWorkspaces(
        this: ILoadOptionsFunctions,
      ): Promise<INodePropertyOptions[]> {
        const returnData: INodePropertyOptions[] = [];

        const workspaces = await (clockifyApiRequestAllItems<Workspace>).call(
          this,
          'GET',
          '/workspaces',
        );

        for (const workspace of workspaces) {
          if (workspace.name === undefined || workspace.id === undefined) {
            continue;
          }

          returnData.push({
            name: workspace.name,
            value: workspace.id,
          });
        }

        return returnData;
      },
    },
  };

  webhookMethods = {
    default: {
      async checkExists(this: IHookFunctions): Promise<boolean> {
        const workspaceId = this.getNodeParameter('workspaceId');

        const responseData = await (clockifyApiRequest<Webhooks>).call(
          this,
          'GET',
          `/workspaces/${workspaceId}/webhooks`,
        );

        if (responseData.webhooks === undefined) {
          return false;
        }

        const webhookUrl = this.getNodeWebhookUrl('default');
        const webhookData: StaticData = this.getWorkflowStaticData('node');

        for (const webhook of responseData.webhooks) {
          if (webhook.url === webhookUrl) {
            webhookData.webhookAuthToken = webhook.authToken;
            webhookData.webhookId = webhook.id;
            return true;
          }
        }

        return false;
      },
      async create(this: IHookFunctions): Promise<boolean> {
        const workspaceId = this.getNodeParameter('workspaceId');
        const name = this.getNodeParameter('name') as string;
        const webhookUrl = this.getNodeWebhookUrl('default') as string;
        const webhookEvent = this.getNodeParameter(
          'webhookEvent',
        ) as WebhookEvent;

        const body: WebhookCreate = {
          name,
          triggerSource: [],
          triggerSourceType: 'WORKSPACE_ID',
          url: webhookUrl,
          webhookEvent,
        };

        let responseData;
        try {
          responseData = await (clockifyApiRequest<Webhook>).call(
            this,
            'POST',
            `/workspaces/${workspaceId}/webhooks`,
            body,
          );
        } catch {
          this.logger.error('Failed to create webhook');
          return false;
        }

        if (
          responseData.authToken === undefined ||
          responseData.id === undefined
        ) {
          this.logger.error('Failed to create webhook');
          return false;
        }

        const webhookData: StaticData = this.getWorkflowStaticData('node');

        webhookData.webhookAuthToken = responseData.authToken;
        webhookData.webhookId = responseData.id;

        return true;
      },
      async delete(this: IHookFunctions): Promise<boolean> {
        const webhookData: StaticData = this.getWorkflowStaticData('node');

        if (webhookData.webhookId === undefined) {
          return true;
        }

        const workspaceId = this.getNodeParameter('workspaceId');

        try {
          await clockifyApiRequest.call(
            this,
            'DELETE',
            `/workspaces/${workspaceId}/webhooks/${webhookData.webhookId}`,
          );
        } catch {
          this.logger.error('Failed to delete webhook');
          return false;
        }

        delete webhookData.webhookAuthToken;
        delete webhookData.webhookId;

        return true;
      },
    },
  };

  async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
    const headerData = this.getHeaderData();

    if (
      headerData['clockify-signature'] === undefined ||
      headerData['clockify-webhook-event-type'] === undefined
    ) {
      return {};
    }

    const webhookData: StaticData = this.getWorkflowStaticData('node');

    if (headerData['clockify-signature'] !== webhookData.webhookAuthToken) {
      return {};
    }

    const webhookEvent = this.getNodeParameter('webhookEvent');

    if (headerData['clockify-webhook-event-type'] !== webhookEvent) {
      return {};
    }

    const req = this.getRequestObject();

    return {
      workflowData: [this.helpers.returnJsonArray(req.body)],
    };
  }
}
