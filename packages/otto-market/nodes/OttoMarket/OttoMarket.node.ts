import {
  ordersOperations,
  ordersFields,
} from './Descriptions/OrdersDescription';
import {
  productsOperations,
  productsFields,
} from './Descriptions/ProductsDescription';
import {
  returnsOperations,
  returnsFields,
} from './Descriptions/ReturnsDescription';
import {
  ottoMarketApiRequest,
  OttoMarketRequestData,
} from './GenericFunctions';
import type {
  IDataObject,
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';
import {
  jsonParse,
  NodeApiError,
  NodeConnectionTypes,
  NodeOperationError,
} from 'n8n-workflow';

export class OttoMarket implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'OTTO Market',
    name: 'ottoMarket',
    icon: {
      dark: 'file:../../icons/Otto.svg',
      light: 'file:../../icons/Otto.svg',
    },
    group: ['transform'],
    version: 1,
    documentationUrl: 'https://api.otto.market/docs#section/Home',
    subtitle: '={{ $parameter["resource"] + ": " + $parameter["operation"] }}',
    description: 'Consume OTTO Market API',
    defaults: {
      name: 'OTTO Market',
    },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: 'ottoMarketApi',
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
            name: 'Product',
            value: 'products',
          },
          {
            name: 'Return',
            value: 'returns',
          },
        ],
        default: 'returns',
        required: true,
      },
      ...returnsOperations,
      ...returnsFields,
      ...ordersOperations,
      ...ordersFields,
      ...productsOperations,
      ...productsFields,
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    let endpoint = '';

    const items = this.getInputData();
    let responseData: IDataObject | IDataObject[];
    const returnData: IDataObject | IDataObject[] = [];
    const resource = this.getNodeParameter('resource', 0) as string;
    const operation = this.getNodeParameter('operation', 0) as string;

    for (let item = 0; item < items.length; item++) {
      try {
        if (resource === 'orders') {
          if (operation === 'getOne') {
            const orderId = this.getNodeParameter('id', item) as string;

            const requestData: OttoMarketRequestData = {
              method: 'GET',
              uri: `/v4/orders/${orderId}`,
              body: '',
            };

            const orderData = await ottoMarketApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ orderData });
          }
        } else if (resource === 'products') {
          if (operation === 'getOne') {
            const sku = this.getNodeParameter('sku', item) as string;

            const [product] = await ottoMarketApiRequest.call(
              this,
              {
                method: 'GET',
                uri: `/v5/products/${encodeURIComponent(sku)}`,
                body: '',
              },
              item,
            );

            returnData.push(product);
          } else if (operation === 'list') {
            const returnAll = this.getNodeParameter(
              'returnAll',
              item,
            ) as boolean;
            const limit = returnAll
              ? Infinity
              : (this.getNodeParameter('limit', item) as number);
            const filters = this.getNodeParameter(
              'filters',
              item,
              {},
            ) as IDataObject;

            const query = new URLSearchParams({
              limit: String(Math.min(limit, 100)),
            });

            for (const [key, value] of Object.entries(filters)) {
              if (value !== '') {
                query.set(key, String(value));
              }
            }

            const countVariations = (pages: IDataObject[]) =>
              pages.reduce(
                (count, page) =>
                  count +
                  ((page.productVariations as IDataObject[] | undefined)
                    ?.length ?? 0),
                0,
              );

            const pages = await ottoMarketApiRequest.call(
              this,
              {
                method: 'GET',
                uri: `/v5/products?${query.toString()}`,
                body: '',
              },
              item,
              {
                stopPagination: (fetched) => countVariations(fetched) >= limit,
              },
            );

            const productVariations = pages
              .flatMap(
                (page) =>
                  (page.productVariations as IDataObject[] | undefined) ?? [],
              )
              .slice(0, limit);

            returnData.push(...productVariations);
          }
        } else if (resource === 'returns') {
          if (operation == 'list') {
            const status = this.getNodeParameter('status', item) as string;

            const query = `?limit=50&status=${status}`;

            const requestData: OttoMarketRequestData = {
              method: 'GET',
              uri: `/v3/returns` + query,
              body: '',
            };

            const positionItems = await ottoMarketApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ positionItems });
          } else if (operation == 'accept' || operation == 'reject') {
            switch (operation) {
              case 'accept':
                endpoint = `/v3/returns/acceptance`;
                break;
              case 'reject':
                endpoint = `/v3/returns/rejection`;
                break;
            }

            const positionItems = parsePositionItems.call(
              this,
              this.getNodeParameter('positionItems', item),
              item,
            );

            const requestData: OttoMarketRequestData = {
              method: 'POST',
              uri: endpoint,
              body: {
                positionItems,
              },
            };

            responseData = await ottoMarketApiRequest.call(
              this,
              requestData,
              item,
            );

            returnData.push({ data: responseData });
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

        if (error instanceof NodeOperationError) {
          // Wrapping an existing NodeOperationError returns it unchanged,
          // without the item index, so set it on the error itself.
          error.context.itemIndex = item;

          throw new NodeOperationError(this.getNode(), error);
        }

        throw new NodeApiError(this.getNode(), error, { itemIndex: item });
      }
    }

    return [this.helpers.returnJsonArray(returnData)];
  }
}

/** Maximum number of position items per accept or reject request. */
const maxPositionItems = 200;

const positionItemsExample =
  'Example: [{"positionItemId": "...", "salesOrderId": "...", "reason": "RETURN_RECEIVED"}]';

/**
 * Returns the position items of an accept or reject operation as an array.
 * The parameter is a JSON string when entered in the editor, but can also be
 * an array when it is set by an expression.
 */
function parsePositionItems(
  this: IExecuteFunctions,
  value: unknown,
  itemIndex: number,
): IDataObject[] {
  let positionItems: unknown = value;

  if (typeof value === 'string') {
    try {
      positionItems = jsonParse(value);
    } catch {
      throw new NodeOperationError(
        this.getNode(),
        'Position Items must be valid JSON',
        { itemIndex, description: positionItemsExample },
      );
    }
  }

  if (!Array.isArray(positionItems) || positionItems.length === 0) {
    throw new NodeOperationError(
      this.getNode(),
      'Position Items must be a non-empty JSON array',
      {
        itemIndex,
        description: positionItemsExample,
      },
    );
  }

  if (positionItems.length > maxPositionItems) {
    throw new NodeOperationError(
      this.getNode(),
      `Position Items can contain at most ${maxPositionItems} items, but contains ${positionItems.length}`,
      {
        itemIndex,
        description: `The OTTO Market API accepts or rejects up to ${maxPositionItems} position items per request. Split them across several input items.`,
      },
    );
  }

  return positionItems as IDataObject[];
}
