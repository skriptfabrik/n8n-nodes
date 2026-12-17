# @skriptfabrik/n8n-nodes-barcode

[![NPM Version](https://img.shields.io/npm/v/@skriptfabrik/n8n-nodes-barcode)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-barcode)
[![NPM Downloads](https://img.shields.io/npm/dt/@skriptfabrik/n8n-nodes-barcode)](https://www.npmjs.com/package/@skriptfabrik/n8n-nodes-barcode)

> Barcode community nodes for your [n8n](https://n8n.io/) workflows

This is an n8n community node. It lets you generate barcodes in various types, formats, and configurations for your n8n
workflows.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Usage](#usage)
[Compatibility](#compatibility)  
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community
nodes documentation.

1. Go to **Settings > Community Nodes**.
2. Select **Install**.
3. Enter `@skriptfabrik/n8n-nodes-barcode` in **Enter npm package name**.
4. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes: select
   **I understand the risks of installing unverified code from a public source**.
5. Select **Install**.

After installing the node, you can use it like any other node. n8n displays the node in search results in the **Nodes**
panel.

## Operations

It supports these operations:

- Encode a provided string into a barcode

The node outputs the barcode as an SVG image (`image/svg+xml`) in the binary output field.

### Convert the barcode to PNG

If you need a raster image, add the built-in **Edit Image** node after the Barcode node:

1. Set **Operation** to **Resize**.
2. Set **Resize Option** to **Percent** and **Width** and **Height** to `100`.
3. Under **Options**, set **Format** to **png**.

Set a **Background Color** in the Barcode node options if the PNG needs an opaque background. Without it, the
background is transparent.

> [!NOTE]
> Up to version 0.x, the node returned a PNG image. Version 1.0 returns SVG so that the package works without
> Node.js dependencies and can be verified for n8n Cloud.

## Usage

### Example: Create an EAN-13 barcode for a product label

This example turns a product's EAN into a barcode image, for instance to place it on a shipping label or in a PDF.

1. Add the **Barcode** node to your workflow after the node that provides the product data.
2. Keep **Operation** set to **Create**.
3. Set **Data** to the value to encode, e.g. `4006381333931` or `{{ $json.ean }}`.
4. Keep **Output Field Name** at `data` or enter another name for the binary field.
5. Under **Options**, set **Barcode Type** to **EAN-13**. Optionally adjust **Height Of The Barcode** (e.g. `60`),
   **Width Of A Single Bar** or **Background Color**, or turn off **Display Value** to hide the text below the bars.

When you run the node, it returns the barcode as an SVG file `barcode.svg` in the binary output field, together with
the Base64-encoded image (`data`) and its `mimeType` in the JSON output.

## Compatibility

Tested against n8n version 1.0+.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
