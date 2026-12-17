# @skriptfabrik/n8n-nodes-headwind-mdm

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-headwind-mdm)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-headwind-mdm)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-headwind-mdm)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-headwind-mdm)

> [Headwind MDM](https://h-mdm.com/) community nodes for your [n8n](https://n8n.io/) workflows

This is an n8n community node and credential. It lets you consume the [Headwind MDM](https://h-mdm.com/) API in your n8n
workflows.
Headwind MDM is a Powerful Open Source Platform to Manage your Enterprise Android Devices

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
3. Enter `@skriptfabrik/n8n-nodes-headwind-mdm` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Search and get applications
- Search application versions
- Search and get configurations
- Search and update configuration application settings
- Search devices
- Search device application settings
- Search device groups

## Credentials

The provided credential can be used to authenticate with a Headwind MDM instance.

## Usage

### Example: Find the devices of a device group

This example lists all devices of a device group, for instance to build an inventory report or to check their state.

1. Add the **Headwind MDM** node to your workflow and select your Headwind MDM credentials.
2. Set **Resource** to **Device** and **Operation** to **Search**.
3. Leave **Filter** empty to list all devices, or enter a search value such as a device number, e.g. `h0001`.
4. Under **Options**, choose the group in **Device Group Name or ID**. Optionally restrict the search to a
   **Configuration Name or ID**, or enable **Embed Configuration** to include the full configuration of each device
   instead of its configuration ID.

When you run the node, it pages through all search results and returns one item per device, including its `id` and
`number`.

### Example: Change an application setting in a configuration

This example sets the value of an application setting for all devices using a configuration, for instance to roll out
a new server URL to an app.

1. Add the **Headwind MDM** node to your workflow and select your Headwind MDM credentials.
2. Set **Resource** to **Configuration Application Setting** and **Operation** to **Update**.
3. Fill in the required fields:
   - **Configuration Name or ID**: choose the configuration from the list, or pass its ID with an expression
   - **Application Name or ID**: choose the application the setting belongs to
   - **Name**: the name of the existing setting, e.g. `server_url`
   - **Value**: the new value, e.g. `https://example.com` or `{{ $json.serverUrl }}`
4. Optionally add a **Comment** under **Additional Fields**.

The setting must already exist in the configuration for this application, otherwise the node fails with a "not found"
error. When you run the node, it saves the configuration and returns the updated application setting.

## Compatibility

Tested against n8n version 2.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Headwind MDM API](https://srv.h-mdm.com/swagger-ui/)
