# @skriptfabrik/n8n-nodes-channable

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-channable)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-channable)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-channable)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-channable)

> [Channable](https://channable.com/) community nodes for your [n8n](https://n8n.io/) workflows

This is an n8n community node and credential. It lets you consume the [Channable](https://channable.com/) API in your n8n
workflows.
Channable is a fully integrated way to market your products online. List, advertise and optimize millions of products
across channels and teams.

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
3. Enter `@skriptfabrik/n8n-nodes-channable` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Retrieve a order with the given ID
- Retrieve a list of orders
- Update the shipment of an order
- Cancel an order
- Return a order manually with the given ID
- Create a test return
- Retrieve a single return with the given ID
- Retrieve a list of returns
- Retrieve a anonymized list of returns
- Update the status of a return
- Update the offers' stock of a selected project

## Credentials

The provided credential can be used to authenticate with Channable.

## Usage

### Example: Fetch orders that still need to be shipped

This example loads all open orders from Channable, for instance to pass them on to a warehouse or ERP system.

1. Add the **Channable** node to your workflow and select your Channable credentials.
2. Set **Resource** to **Order** and **Operation** to **Get Many**.
3. Enable **Return All**, or keep it off and set a **Limit** (`1` to `100`, default `50`).
4. Under **Filters**, set **Status** to **Not Shipped**. You can narrow the result further, e.g. with **Start Date**,
   **End Date** or **Search**.
5. Leave **Project ID** empty to use the project from the credentials, or enter another project ID.

When you run the node, it returns one item per order as returned by the Channable API.

### Example: Report a shipment to the marketplace

This example sends the tracking information of a shipped order to Channable, which propagates it to the marketplace.

1. Add the **Channable** node and select your Channable credentials.
2. Set **Resource** to **Order** and **Operation** to **Update Shipment**.
3. Fill in the required fields:
   - **Order Identifier**: the Channable order ID, e.g. `{{ $json.id }}` from a previous **Get Many** step
   - **Tracking Code**: the tracking number of the parcel, e.g. `3SABCD1234567`
   - **Transporter**: the transporter code as expected by the marketplace, e.g. `POSTNL`
4. For a partial shipment, add **Order Item IDs** under **Additional Fields** as a comma-separated list, e.g.
   `123, 124`. Leave it empty to ship all order items.

When you run the node, it returns the response of the Channable API in the `result` field.

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Channable API (v1)](https://api.channable.com/v1/docs/)
