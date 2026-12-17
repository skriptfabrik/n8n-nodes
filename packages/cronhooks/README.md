# @skriptfabrik/n8n-nodes-cronhooks

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-cronhooks)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-cronhooks)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-cronhooks)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-cronhooks)

> [Cronhooks](https://cronhooks.io/) community nodes for your [n8n](https://n8n.io/) workflows

This is an n8n community node. It lets you use [Cronhooks](https://cronhooks.io/) webhooks as trigger nodes for your n8n
workflows.

Cronhooks enables you to invoke your webhooks at any given date time or repeatedly using cron expressions in any timezone
and get instant alerts for failures.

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
3. Enter `@skriptfabrik/n8n-nodes-cronhooks` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Register a webhook in the API which will call the trigger node on configured schedule

## Credentials

The provided credential can be used to authenticate with Cronhooks.

## Usage

### Example: Run a workflow every weekday morning

This example starts a workflow at 8:00 from Monday to Friday, for instance to send a daily report, with the schedule
managed by cronhooks.io instead of n8n.

1. Add the **cronhooks.io Trigger** node and select your **cronhooks.io API** credentials. The credentials must
   contain the **Webhook Secret**, which the trigger uses to verify the signature of incoming requests.
2. Enter a **Title** for the schedule, e.g. `Daily report`. The schedule appears under this title in cronhooks.io.
3. Enter the **CRON Expression** `0 8 * * 1-5`. The schedule is created in the `Europe/Berlin` timezone.
4. Optionally choose a **Group Name or ID** to file the schedule in one of your cronhooks.io groups, or keep **None**.
5. Activate the workflow. n8n creates a recurring schedule in cronhooks.io that calls the trigger's webhook URL and
   deletes it again when you deactivate the workflow.

The trigger outputs the request body cronhooks.io sends with each call, which includes the details of the schedule.

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Cronhooks API](https://docs.cronhooks.io/)
