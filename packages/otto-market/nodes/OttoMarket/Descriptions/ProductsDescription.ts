import type { INodeProperties } from 'n8n-workflow';

export const productsOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: ['products'],
      },
    },
    options: [
      {
        name: 'Get',
        value: 'getOne',
        action: 'Get a product variation',
        description: 'Retrieve a product variation by its SKU',
      },
      {
        name: 'List',
        value: 'list',
        action: 'List product variations',
        description: 'Retrieve a list of product variations',
      },
    ],
    default: 'list',
  },
];

export const productsFields: INodeProperties[] = [
  {
    displayName: 'SKU',
    name: 'sku',
    type: 'string',
    displayOptions: {
      show: {
        operation: ['getOne'],
        resource: ['products'],
      },
    },
    default: '',
    required: true,
    description:
      'SKU of the product variation. For SKUs that contain a slash or a dot, use the List operation with the SKU filter instead.',
  },
  {
    displayName: 'Return All',
    name: 'returnAll',
    type: 'boolean',
    displayOptions: {
      show: {
        operation: ['list'],
        resource: ['products'],
      },
    },
    default: false,
    description: 'Whether to return all results or only up to a given limit',
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    displayOptions: {
      show: {
        operation: ['list'],
        resource: ['products'],
        returnAll: [false],
      },
    },
    typeOptions: {
      minValue: 1,
    },
    default: 50,
    description: 'Max number of results to return',
  },
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filter',
    displayOptions: {
      show: {
        operation: ['list'],
        resource: ['products'],
      },
    },
    default: {},
    options: [
      {
        displayName: 'Brand ID',
        name: 'brandId',
        type: 'string',
        default: '',
        description: 'Only return product variations of this brand',
      },
      {
        displayName: 'Category',
        name: 'category',
        type: 'string',
        default: '',
        description: 'Only return product variations of this category',
      },
      {
        displayName: 'Product Reference',
        name: 'productReference',
        type: 'string',
        default: '',
        description:
          'Only return product variations with this product reference',
      },
      {
        displayName: 'SKU',
        name: 'sku',
        type: 'string',
        default: '',
        description: 'Only return product variations with this SKU',
      },
    ],
  },
];
