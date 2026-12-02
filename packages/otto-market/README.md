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

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [OTTO Market API](https://api.otto.market/docs/)
