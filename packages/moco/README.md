# @skriptfabrik/n8n-nodes-moco

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-moco)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-moco)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-moco)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-moco)

> MOCO community nodes for your [n8n](https://n8n.io/) workflows

This is an n8n community node. It lets you use [MOCO](https://www.mocoapp.com/) in your n8n workflows.

MOCO is an ERP agency software with the following features:

- Time recording
- Billing
- Customer acquisition
- Capacity planning
- Personnel & contacts
- Expenses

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
3. Enter `@skriptfabrik/n8n-nodes-moco` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Create, delete, get, list and update activities
- Create, delete, get, list and update companies
- Create, delete, get, list and update contacts
- Create, delete, get, list and update deals
- Create, delete, get, list and update projects
- Create, delete, get, list and update users

## Credentials

Create a free [MOCO account](https://www.mocoapp.com/anmeldung/start) which allows you to test it for 30 days without
obligation.

- Remember the Sub-Domain
- Generate an API Key here: Settings -> Extensions -> API & WebHooks -> API Keys
- Find the Web Hook Secret here: Settings -> Extensions -> API & WebHooks -> WebHooks

## Usage

### Example: Log time as a MOCO activity

This example books two hours on a project task, for instance from a form submission or a time tracker.

1. Add the **MOCO** node to your workflow and select your MOCO credentials.
2. Set **Resource** to **Activity** and **Operation** to **Create**.
3. Fill in the required fields:
   - **Date**: the day the work was done, e.g. `2026-01-15` or `{{ $now.toFormat('yyyy-MM-dd') }}`
   - **Project Name or ID**: choose the project from the list, or pass its ID with an expression
   - **Task Name or ID**: choose a task of the selected project
   - **Seconds**: the time spent, e.g. `7200` for two hours
4. Optionally set a **Description** (e.g. `Sprint planning`) and, under **Additional Fields**, mark the activity
   as **Billable** or add a **Tag**.
5. To book the time for another user, select them in **Impersonate User Name or ID**. The user who owns the API key
   needs the permission to manage other users' activities in MOCO.

When you run the node, it returns the created activity as returned by the MOCO API, including its `id`, `hours`,
`project` and `task`.

### Example: React to new activities with the MOCO Trigger

This example starts a workflow every time someone books time in MOCO, for instance to post a message in a chat tool.

1. Add the **MOCO Trigger** node and select your MOCO credentials. The credentials must contain the
   **Web Hook Secret**, which the trigger uses to verify the signature of incoming requests.
2. Set **Trigger On** to **Activity Created**.
3. Connect the next node, e.g. a Slack node, and use the activity data in expressions such as
   `{{ $json.user.firstname }} booked {{ $json.hours }} h on {{ $json.project.name }}`.
4. Activate the workflow. n8n registers the webhook in MOCO and removes it again when you deactivate the workflow.

The trigger outputs the MOCO object of the event, here the created activity.

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [MOCO API Documentation](https://hundertzehn.github.io/mocoapp-api-docs/)
