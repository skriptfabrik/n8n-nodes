import type { INodeProperties } from 'n8n-workflow';

export const ordersOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: ['orders'],
      },
    },
    options: [
      {
        name: 'Cancel',
        value: 'cancel',
        description: 'Cancel an order and propagate it to the marketplace',
        action: 'Cancel an order',
      },
      {
        name: 'Get',
        value: 'getOne',
        description: 'Get order by identifier',
        action: 'Get one order',
      },
      {
        name: 'Get Many',
        value: 'getAll',
        description: 'Get many orders',
        action: 'Get many orders',
      },
      {
        name: 'Manual Return',
        value: 'returnManual',
        description: 'Return a order manually',
        action: 'Manual order return',
      },
      {
        name: 'Update Shipment',
        value: 'shipment',
        description:
          'Update the shipment of an order and propagate it to the marketplace',
        action: 'Update the shipment of an order',
      },
    ],
    default: 'getOne',
  },
];

const orderStatuses = [
  'awaiting_confirmation',
  'cancellation_request',
  'cancelled',
  'manual',
  'not_shipped',
  'partial',
  'pending_cancellation',
  'pending_shipment',
  'processing',
  'shipped',
  'waiting',
];

export const ordersFields: INodeProperties[] = [
  {
    displayName: 'Order Identifier',
    name: 'id',
    type: 'string',
    displayOptions: {
      show: {
        operation: ['cancel', 'getOne', 'returnManual', 'shipment'],
        resource: ['orders'],
      },
    },
    placeholder: '',
    default: undefined,
    required: true,
    description: 'Unique order ID',
  },
  {
    displayName: 'Products (Json)',
    name: 'products',
    type: 'json',
    displayOptions: {
      show: {
        operation: ['returnManual'],
        resource: ['orders'],
      },
    },
    placeholder: '',
    default: '[]',
    description: 'Array of objects (Products)',
    typeOptions: {
      alwaysOpenEditWindow: true,
    },
  },
  {
    displayName: 'Return All',
    name: 'returnAll',
    type: 'boolean',
    displayOptions: {
      show: {
        operation: ['getAll'],
        resource: ['orders'],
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
        operation: ['getAll'],
        resource: ['orders'],
        returnAll: [false],
      },
    },
    typeOptions: {
      minValue: 1,
      maxValue: 100,
    },
    default: 50,
    description: 'Max number of results to return',
  },
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filter',
    default: {},
    displayOptions: {
      show: {
        operation: ['getAll'],
        resource: ['orders'],
      },
    },
    options: [
      {
        displayName: 'End Date',
        name: 'end_date',
        type: 'dateTime',
        default: '',
      },
      {
        displayName: 'Errors Only',
        name: 'errors',
        type: 'boolean',
        default: false,
        description: 'Whether to return only orders with errors',
      },
      {
        displayName: 'Last Modified After',
        name: 'last_modified_after',
        type: 'dateTime',
        default: '',
      },
      {
        displayName: 'Last Modified Before',
        name: 'last_modified_before',
        type: 'dateTime',
        default: '',
      },
      {
        displayName: 'Retrieved At End',
        name: 'retrieved_at_end',
        type: 'dateTime',
        default: '',
      },
      {
        displayName: 'Retrieved At Start',
        name: 'retrieved_at_start',
        type: 'dateTime',
        default: '',
      },
      {
        displayName: 'Search',
        name: 'search',
        type: 'string',
        default: '',
        description: 'Any text based search query',
      },
      {
        displayName: 'Start Date',
        name: 'start_date',
        type: 'dateTime',
        default: '',
      },
      {
        displayName: 'Status',
        name: 'status',
        type: 'multiOptions',
        options: orderStatuses.map((status) => ({
          name: status
            .split('_')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' '),
          value: status,
        })),
        default: [],
      },
    ],
  },
  {
    displayName: 'Tracking Code',
    name: 'trackingCode',
    type: 'string',
    displayOptions: {
      show: {
        operation: ['shipment'],
        resource: ['orders'],
      },
    },
    default: '',
    required: true,
  },
  {
    displayName: 'Transporter',
    name: 'transporter',
    type: 'string',
    displayOptions: {
      show: {
        operation: ['shipment'],
        resource: ['orders'],
      },
    },
    placeholder: 'e.g. POSTNL',
    default: '',
    required: true,
    description: 'Transporter code as expected by the marketplace',
  },
  {
    displayName: 'Additional Fields',
    name: 'additionalFields',
    type: 'collection',
    placeholder: 'Add Field',
    default: {},
    displayOptions: {
      show: {
        operation: ['shipment'],
        resource: ['orders'],
      },
    },
    options: [
      {
        displayName: 'Delivery Bill ID',
        name: 'delivery_bill_id',
        type: 'string',
        default: '',
      },
      {
        displayName: 'Order Item IDs',
        name: 'order_item_ids',
        type: 'string',
        default: '',
        description:
          'Comma-separated Channable order item IDs for a partial shipment. Leave empty to ship all order items.',
      },
      {
        displayName: 'Return Tracking Code',
        name: 'return_tracking_code',
        type: 'string',
        default: '',
      },
      {
        displayName: 'Return Transporter',
        name: 'return_transporter',
        type: 'string',
        default: '',
      },
    ],
  },
  {
    displayName: 'Additional Fields',
    name: 'additionalFields',
    type: 'collection',
    placeholder: 'Add Field',
    default: {},
    displayOptions: {
      show: {
        operation: ['cancel'],
        resource: ['orders'],
      },
    },
    options: [
      {
        displayName: 'Order Item IDs',
        name: 'order_item_ids',
        type: 'string',
        default: '',
        description:
          'Comma-separated Channable order item IDs for a partial cancellation. Leave empty to cancel all order items.',
      },
    ],
  },
];
