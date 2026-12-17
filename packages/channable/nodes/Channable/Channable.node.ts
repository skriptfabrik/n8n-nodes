import {
  ordersOperations,
  ordersFields,
} from './Descriptions/OrdersDescription';
import {
  returnsOperations,
  returnsFields,
} from './Descriptions/ReturnsDescription';
import {
  stockUpdatesOperations,
  stockUpdatesFields,
} from './Descriptions/StockUpdatesDescription';
import { channableApiRequest, ChannableRequestData } from './GenericFunctions';
import type {
  IDataObject,
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';
import {
  NodeApiError,
  NodeConnectionTypes,
  NodeOperationError,
} from 'n8n-workflow';

export class Channable implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Channable',
    name: 'channable',
    icon: {
      dark: 'file:../../icons/Channable.svg',
      light: 'file:../../icons/Channable.svg',
    },
    group: ['transform'],
    version: 1,
    documentationUrl: 'https://api.channable.com/v1/docs#section/Introduction',
    subtitle: '={{ $parameter["resource"] + ": " + $parameter["operation"] }}',
    description: 'Consume Channable API',
    defaults: {
      name: 'Channable',
    },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: 'channableApi',
        required: true,
      },
    ],
    properties: [
      {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        noDataExpression: true,
        options: [
          {
            name: 'Order',
            value: 'orders',
          },
          {
            name: 'Return',
            value: 'returns',
          },
          {
            name: 'Stock Update',
            value: 'stockUpdates',
          },
        ],
        default: 'returns',
        required: true,
      },
      ...ordersOperations,
      ...ordersFields,
      ...returnsOperations,
      ...returnsFields,
      ...stockUpdatesOperations,
      ...stockUpdatesFields,
      {
        displayName: 'Additional Options',
        name: 'options',
        type: 'collection',
        placeholder: 'Add Option',
        default: {},
        options: [
          {
            displayName: 'Project ID',
            name: 'projectId',
            type: 'string',
            default: '',
            description:
              'Overrides the project ID from the credentials, if not empty',
          },
        ],
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: IDataObject | IDataObject[] = [];
    const resource = this.getNodeParameter('resource', 0) as string;
    const operation = this.getNodeParameter('operation', 0) as string;

    for (let item = 0; item < items.length; item++) {
      try {
        if (resource === 'orders') {
          if (operation === 'getOne') {
            const orderId = this.getNodeParameter('id', item) as string;

            const requestData: ChannableRequestData = {
              method: 'GET',
              url: `/orders/${orderId}`,
              body: '',
            };

            const orderData: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ ...orderData[0] });
          } else if (operation === 'returnManual') {
            const orderId = this.getNodeParameter('id', item) as string;
            const products = this.getNodeParameter('products', item) as string;

            const requestData: ChannableRequestData = {
              method: 'POST',
              url: `/orders/${orderId}/return`,
              body: {
                products,
              },
            };

            const result: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ result });
          } else if (operation === 'getAll') {
            const returnAll = this.getNodeParameter(
              'returnAll',
              item,
            ) as boolean;
            const filters = this.getNodeParameter(
              'filters',
              item,
            ) as IDataObject;

            const qs: IDataObject = Object.fromEntries(
              Object.entries(filters).filter(
                ([, value]) =>
                  value !== '' &&
                  value !== false &&
                  !(Array.isArray(value) && value.length === 0),
              ),
            );

            if (!returnAll) {
              qs.limit = this.getNodeParameter('limit', item) as number;
            }

            const requestData: ChannableRequestData = {
              method: 'GET',
              url: '/orders',
              body: '',
              qs,
              apiVersion: 'v2',
              paginate: returnAll,
            };

            const pages: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            for (const page of pages) {
              returnData.push(...((page.orders as IDataObject[]) ?? []));
            }
          } else if (operation === 'shipment') {
            const orderId = this.getNodeParameter('id', item) as string;
            const { order_item_ids, ...additionalFields } =
              this.getNodeParameter('additionalFields', item) as IDataObject;

            const body: IDataObject = {
              tracking_code: this.getNodeParameter('trackingCode', item),
              transporter: this.getNodeParameter('transporter', item),
              ...additionalFields,
            };

            if (order_item_ids) {
              body.order_item_ids = parseOrderItemIds.call(
                this,
                order_item_ids as string,
                item,
              );
            }

            const requestData: ChannableRequestData = {
              method: 'POST',
              url: `/orders/${orderId}/shipment`,
              body,
            };

            const result: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ result });
          } else if (operation === 'cancel') {
            const orderId = this.getNodeParameter('id', item) as string;
            const { order_item_ids } = this.getNodeParameter(
              'additionalFields',
              item,
            ) as IDataObject;

            const body: IDataObject = {};

            if (order_item_ids) {
              body.order_item_ids = parseOrderItemIds.call(
                this,
                order_item_ids as string,
                item,
              );
            }

            const requestData: ChannableRequestData = {
              method: 'POST',
              url: `/orders/${orderId}/cancel`,
              body,
            };

            const result: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ result });
          }
        } else if (resource === 'stockUpdates') {
          if (operation === 'updateStock') {
            const stocks = this.getNodeParameter('stocks', item) as string;

            const requestData: ChannableRequestData = {
              method: 'POST',
              url: `/stock_updates`,
              body: stocks,
            };

            const result: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ result });
          }
        } else if (resource === 'returns') {
          if (operation == 'list' || operation == 'listAnonymized') {
            const options = this.getNodeParameter(
              'additionalFields',
              item,
            ) as Record<string, boolean | string>;

            const qs: IDataObject = {
              ...options,
            };

            const requestData: ChannableRequestData = {
              method: 'GET',
              url: `/${operation === 'list' ? 'returns' : 'anonymous_returns'}`,
              body: '',
              qs,
            };

            const returns: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ returns });
          } else if (operation === 'getOne') {
            const returnId = this.getNodeParameter('id', item) as string;

            const requestData: ChannableRequestData = {
              method: 'GET',
              url: `/returns/${returnId}`,
              body: '',
            };

            const returnResult: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ ...returnResult[0] });
          } else if (operation === 'createTest') {
            const order_id = this.getNodeParameter('id', item) as number;

            const requestData: ChannableRequestData = {
              method: 'POST',
              url: `/returns/test`,
              body: {
                order_id,
              },
            };

            const result: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ result });
          } else if (operation === 'update') {
            const returnId = this.getNodeParameter('id', item) as string;
            const status = this.getNodeParameter('status', item) as string;

            const requestData: ChannableRequestData = {
              method: 'POST',
              url: `/returns/${returnId}/status`,
              body: {
                status,
              },
            };

            const result: IDataObject[] = await channableApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ result });
          }
        }
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: { error: (error as NodeApiError).message },
            pairedItem: { item },
          });
          continue;
        }

        throw new NodeApiError(this.getNode(), error, { itemIndex: item });
      }
    }

    return [this.helpers.returnJsonArray(returnData)];
  }
}

function parseOrderItemIds(
  this: IExecuteFunctions,
  value: string,
  itemIndex: number,
): number[] {
  const ids = value
    .split(',')
    .map((id) => id.trim())
    .filter((id) => id.length > 0);

  const invalidIds = ids.filter((id) => !/^\d+$/.test(id));

  if (invalidIds.length > 0) {
    throw new NodeOperationError(
      this.getNode(),
      `Invalid order item IDs: ${invalidIds.join(', ')}`,
      {
        description: 'Order item IDs must be comma-separated integers',
        itemIndex,
      },
    );
  }

  return ids.map((id) => Number(id));
}
