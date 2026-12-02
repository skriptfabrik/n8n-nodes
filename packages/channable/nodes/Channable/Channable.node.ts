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
import { NodeApiError, NodeConnectionTypes } from 'n8n-workflow';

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
        displayName: 'Project ID',
        name: 'projectId',
        type: 'string',
        placeholder: '',
        default: '',
      },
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
