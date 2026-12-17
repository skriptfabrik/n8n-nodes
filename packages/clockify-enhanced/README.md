# @skriptfabrik/n8n-nodes-clockify-enhanced

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-clockify-enhanced)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-clockify-enhanced)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-clockify-enhanced)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-clockify-enhanced)

> Enhanced [Clockify](https://clockify.me/) community nodes for your [n8n](https://n8n.io/) workflows

This is an n8n community node. It lets you use [Clockify](https://clockify.me/) webhooks as trigger nodes for your n8n workflows.

Clockify is a time tracker and timesheet app for teams.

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
3. Enter `@skriptfabrik/n8n-nodes-clockify-enhanced` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Register a webhook in the API which will call the trigger node on configured event
- Update a project with the given ID
- Patch the memberships of a project with the given ID
- Add members to a project with the given ID
- Remove members from a project with the given ID

## Credentials

The provided **Clockify Enhanced API** credential can be used to authenticate with Clockify. It requires a Clockify API
key, which you can generate in your Clockify profile settings. The built-in n8n Clockify credential cannot be used with
these nodes.

## Usage

### Example: Add users to a Clockify project

This example adds new team members to a project, for instance when they are staffed on it in another tool.

1. Add the **Clockify Enhanced** node to your workflow and select your **Clockify Enhanced API** credentials.
2. Set **Resource** to **Project Membership** and **Operation** to **Assign**.
3. Fill in the required fields:
   - **Workspace Name or ID**: choose your Clockify workspace from the list
   - **Project Name or ID**: choose the project, or pass its ID with an expression such as `{{ $json.projectId }}`
   - **User Names or IDs**: choose the users to add; the list only shows workspace users who are not yet members of
     the selected project
4. To take users off a project instead, use the **Remove** operation, or **Patch** to set the complete list of
   project members at once.

When you run the node, it returns the response of the Clockify API for the changed project.

### Example: React to new time entries with the Clockify Enhanced Trigger

This example starts a workflow every time someone creates a time entry in Clockify, for instance to sync it to
another system.

1. Add the **Clockify Enhanced Trigger** node and select your **Clockify Enhanced API** credentials.
2. Choose your workspace in **Workspace Name or ID**.
3. Enter a **Webhook Name**, e.g. `n8n time entries`. The webhook appears under this name in Clockify.
4. Set **Webhook Event** to **Time Entry Created**.
5. Activate the workflow. n8n registers the webhook in the selected Clockify workspace and removes it again when you
   deactivate the workflow. Incoming requests are only accepted if their signature matches the token Clockify issued
   for this webhook and their event type matches the selected **Webhook Event**.

The trigger outputs the payload Clockify sends with the event, here the created time entry.

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Clockify API (v1)](https://docs.clockify.me/)
