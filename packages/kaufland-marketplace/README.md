# @skriptfabrik/n8n-nodes-kaufland-marketplace

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-kaufland-marketplace)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-kaufland-marketplace)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-kaufland-marketplace)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-kaufland-marketplace)

> [Kaufland Marketplace](https://www.kauflandglobalmarketplace.com/en/) community nodes for your [n8n](https://n8n.io/)
> workflows

This is an n8n community node and credential. It lets you consume the [Kaufland Marketplace](https://www.kauflandglobalmarketplace.com/en/)
API in your n8n workflows.
Kaufland Marketplace enables you to sell on a variety of country-specific marketplaces with just one registration. Our
multi-marketplace technology allows you to centrally control your offers, orders and product data and supports you with
further services that you need as a global player. Kaufland Global Marketplace offers you an ideal infrastructure to
grow internationally and combines concentrated trading power with state-of-the-art platform technology. As a Kaufland
Global Marketplace seller, you expand your sales strategy and increase your reach and target groups..

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Usage](#usage)
[Compatibility](#compatibility)  
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community
nodes documentation.

1. Go to **Settings > Community Nodes**.
2. Select **Install**.
3. Enter `@skriptfabrik/n8n-nodes-kaufland-marketplace` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Retrieve single or multiple orders
- Accept returns
- Clarify returns
- Reject returns
- Repair returns
- Retrieve return information with the given ID, status, or tracking code
- Retrieve order units

## Credentials

The provided credential can be used to authenticate with Kaufland Marketplace.

## Usage

### Example: Load your orders

This example fetches the orders of your Kaufland shop, for instance to sync them into an ERP system or a spreadsheet.

1. Add the **Kaufland Marketplace** node to your workflow and select your Kaufland Marketplace credentials.
2. Set **Resource** to **Order** and **Operation** to **Get Many**.
3. Optionally adjust **Limit** (default `50`, maximum `100`), the number of orders requested per API call, and
   **Offset** (default `0`) to skip the first orders.

The node follows the pagination of the Kaufland API and returns one item per order, as returned by the API. To load a
single order, use the **Get** operation with its **Order Identifier** instead.

### Example: Check open returns

This example lists returns that still need attention, for instance to notify your customer service team.

1. Add the **Kaufland Marketplace** node to your workflow and select your Kaufland Marketplace credentials.
2. Set **Resource** to **Return** and **Operation** to **Retrieving Return Information by Status**.
3. In **Status**, select one or more statuses, e.g. **Return Requested** and **Package Received**.

The node returns the API response as a single item, with the matching returns in its `data` list. Use a **Split Out**
node on `data` to process each return individually.

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Kaufland Marketplace API](https://sellerapi.kaufland.com/)
