# @skriptfabrik/n8n-nodes-otto-market

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-otto-market)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-otto-market)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-otto-market)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-otto-market)

> [OTTO Market](https://www.otto.market/en.html) community nodes for your [n8n](https://n8n.io/) workflows

This is an n8n community node and credential. It lets you consume the [OTTO Market](https://www.otto.market/en.html)
API in your n8n workflows.
OTTO Market a reputable trading platform for retailers with a wide reach, clear retailer criteria and a fair fee system.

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
3. Enter `@skriptfabrik/n8n-nodes-otto-market` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Retrieve a order with the given ID
- Retrieve a list of returns
- Accept a return
- Reject a return
- Retrieve a product variation by its SKU
- Retrieve a list of product variations

## Credentials

The provided credential can be used to authenticate with OTTO Market. Choose the **Production** or **Sandbox**
environment in the credential. The sandbox needs its own credentials.

The credential supports two grant types:

- **Client Credentials (recommended):** Client ID and client secret of an app that you create in the OTTO Partner
  Connect portal, see [Authorization](https://api.otto.market/docs/sellers-integration). Select the scopes the token
  is requested for (Orders, Products, Returns). They must be enabled for the app.
- **Password (legacy):** Username and password of an OTTO Market API user. OTTO no longer documents this grant type.
  Existing credentials keep using it.

Requests that fail because of the API rate limit (HTTP 429) are retried up to five times. The node waits as long as
the `Retry-After` header asks for, or with an increasing delay if the header is missing.

## Usage

### Example: Accept returned items

This example accepts returns once the parcels have arrived in your warehouse, for instance triggered by a scan in your
warehouse system.

1. Add the **OTTO Market** node to your workflow and select your OTTO Market credentials. With the client credentials
   grant, the **Returns** scope must be selected.
2. Set **Resource** to **Return** and **Operation** to **Accept**.
3. Switch **Position Items (Json)** to **Expression** and enter a JSON array of the position items to accept, e.g.
   `[{"positionItemId": "{{ $json.positionItemId }}", "salesOrderId": "{{ $json.salesOrderId }}", "condition": "A"}]`.
   Each item needs `positionItemId` and `salesOrderId`; `condition` (A–E) is optional. One request accepts up to 200
   position items, so split larger batches across several input items.
4. To look up the returns first, add another **OTTO Market** node before it with **Resource** set to **Return**,
   **Operation** set to **List** and **Status** set to e.g. **ANNOUNCED**.

When you run the node, it returns one item per input item with a `data` field that holds the response of the OTTO
Market API.

### Example: List the product variations of a brand

This example reads all product variations of one brand, for instance to sync them with a shop or an ERP system.

1. Add the **OTTO Market** node and select your OTTO Market credentials. With the client credentials grant, the
   **Products** scope must be selected.
2. Set **Resource** to **Product** and **Operation** to **List**.
3. Enable **Return All**, or leave it disabled and set **Limit** (default `50`).
4. Under **Filters**, add **Brand ID** and enter the ID of the brand. You can also filter by **Category**,
   **Product Reference** or **SKU**.

The node follows the pagination of the OTTO Market API and returns one item per product variation.

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [OTTO Market API](https://api.otto.market/docs/)
