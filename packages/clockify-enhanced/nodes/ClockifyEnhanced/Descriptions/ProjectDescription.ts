import type { INodeProperties } from 'n8n-workflow';

export const projectOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: ['project'],
      },
    },
    options: [
      {
        name: 'Update',
        value: 'update',
        description: 'Update a project',
        action: 'Update a project',
      },
    ],
    default: 'update',
  },
];

export const projectFields: INodeProperties[] = [
  /* -------------------------------------------------------------------------- */
  /*                                 project:update                             */
  /* -------------------------------------------------------------------------- */
  {
    displayName: 'Project Name or ID',
    name: 'projectId',
    type: 'options',
    description:
      'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
    typeOptions: {
      loadOptionsDependsOn: ['workspaceId'],
      loadOptionsMethod: 'loadProjects',
    },
    required: true,
    default: '',
    displayOptions: {
      show: {
        operation: ['update'],
        resource: ['project'],
      },
    },
  },
  {
    displayName: 'Update Fields',
    name: 'updateFields',
    type: 'collection',
    placeholder: 'Add Field',
    displayOptions: {
      show: {
        operation: ['update'],
        resource: ['project'],
      },
    },
    default: {},
    options: [
      {
        displayName: 'Archived',
        name: 'archived',
        type: 'boolean',
        default: false,
        description: 'Whether project is archived or not',
      },
      {
        displayName: 'Billable',
        name: 'billable',
        type: 'boolean',
        default: true,
        description: 'Whether project is billable or not',
      },
      {
        displayName: 'Client Name or ID',
        name: 'clientId',
        type: 'options',
        description:
          'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
        typeOptions: {
          loadOptionsDependsOn: ['workspaceId'],
          loadOptionsMethod: 'loadClients',
        },
        default: '',
      },
      {
        displayName: 'Color',
        name: 'color',
        type: 'color',
        default: '#0000FF',
        description:
          "Color format ^#(?:[0-9a-fA-F]{6}){1}$. Explanation: A valid color code should start with '#' and consist of six hexadecimal characters, representing a color in hexadecimal format. Color value is in standard RGB hexadecimal format",
      },
      {
        displayName: 'Is Public',
        name: 'isPublic',
        type: 'boolean',
        default: false,
        description: 'Whether project is public or not',
      },
      {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        default: '',
        description:
          'Name of the project which must be at least 2 characters long and less than 250 characters',
      },
      {
        displayName: 'Note',
        name: 'note',
        type: 'string',
        default: '',
        description: 'Note about the project',
      },
      {
        displayName: 'Time Estimate',
        name: 'timeEstimate',
        type: 'fixedCollection',
        default: {},
        placeholder: 'Add Time Estimate',
        description:
          'Time estimate of the project, set via the dedicated project estimate endpoint',
        options: [
          {
            displayName: 'Time Estimate',
            name: 'values',
            values: [
              {
                displayName: 'Active',
                name: 'active',
                type: 'boolean',
                default: true,
                description: 'Whether the time estimate is active',
              },
              {
                displayName: 'Estimate',
                name: 'estimate',
                type: 'string',
                default: '',
                placeholder: 'PT1H30M',
                description:
                  'Estimated duration in ISO-8601 format, e.g. PT1H30M. Only used for manual estimates.',
              },
              {
                displayName: 'Include Non-Billable',
                name: 'includeNonBillable',
                type: 'boolean',
                default: false,
                description:
                  'Whether non-billable time is included in the estimate',
              },
              {
                displayName: 'Reset Option',
                name: 'resetOption',
                type: 'options',
                options: [
                  {
                    name: 'Monthly',
                    value: 'MONTHLY',
                  },
                  {
                    name: 'Never',
                    value: '',
                  },
                  {
                    name: 'Weekly',
                    value: 'WEEKLY',
                  },
                  {
                    name: 'Yearly',
                    value: 'YEARLY',
                  },
                ],
                default: '',
                description: 'Whether and how often the estimate is reset',
              },
              {
                displayName: 'Type',
                name: 'type',
                type: 'options',
                options: [
                  {
                    name: 'Auto',
                    value: 'AUTO',
                    description: 'Estimate calculated from the task estimates',
                  },
                  {
                    name: 'Manual',
                    value: 'MANUAL',
                    description: 'Estimate for the entire project',
                  },
                ],
                default: 'MANUAL',
              },
            ],
          },
        ],
      },
    ],
  },
];
