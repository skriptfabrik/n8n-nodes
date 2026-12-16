import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const EXIT_OK = 0;
const EXIT_FAIL = 1;
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPT_DIR, '..', '..');
const WORKSPACE_FILE = join(REPO_ROOT, 'pnpm-workspace.yaml');
const MISE_FILE = join(REPO_ROOT, 'mise.toml');
const N8N_IMAGE = 'docker.n8n.io/n8nio/n8n';
const N8N_WORKFLOW_PACKAGE_JSON =
  '/usr/local/lib/node_modules/n8n/node_modules/n8n-workflow/package.json';

function printHelp() {
  process.stdout.write(
    `Sync the n8n-workflow override in pnpm-workspace.yaml with the version bundled in the n8n image pinned by N8N_VERSION in mise.toml.
 Requires Docker.
 Usage:
   node tools/scripts/sync-n8n-workflow-override.mjs [--check]
 Options:
   --check      Fail if the override is out of date instead of writing the fix
   --help, -h   Show this help message
 `,
  );
}

function getN8nVersion() {
  const miseToml = readFileSync(MISE_FILE, 'utf8');
  const match = miseToml.match(/^N8N_VERSION\s*=\s*"([^"]+)"/m);

  if (!match) {
    throw new Error(`Could not find "N8N_VERSION" in ${MISE_FILE}`);
  }

  return match[1];
}

function getN8nWorkflowVersion() {
  const image = `${N8N_IMAGE}:${getN8nVersion()}`;

  try {
    return execFileSync(
      'docker',
      [
        'run',
        '--rm',
        '--entrypoint',
        'node',
        image,
        '-p',
        `require('${N8N_WORKFLOW_PACKAGE_JSON}').version`,
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
    ).trim();
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(
        'Docker is required to read the n8n-workflow version from the n8n image, but the "docker" command was not found.',
      );
    }

    throw new Error(
      `Could not read the n8n-workflow version from ${image}: ${error.stderr?.trim() || error.message}`,
    );
  }
}

function withSyncedOverride(workspaceYaml, version) {
  const lines = workspaceYaml.split('\n');
  const overrideLine = `  n8n-workflow: ${version}`;
  const overridesHeaderIndex = lines.findIndex((line) =>
    /^overrides:\s*$/.test(line),
  );

  if (overridesHeaderIndex === -1) {
    throw new Error(
      'Could not find an "overrides:" section in pnpm-workspace.yaml',
    );
  }

  let blockEndIndex = overridesHeaderIndex + 1;

  while (blockEndIndex < lines.length && /^ {2}\S/.test(lines[blockEndIndex])) {
    blockEndIndex += 1;
  }

  const existingEntryIndex = lines.findIndex(
    (line, index) =>
      index > overridesHeaderIndex &&
      index < blockEndIndex &&
      /^ {2}n8n-workflow:/.test(line),
  );

  if (existingEntryIndex !== -1) {
    lines[existingEntryIndex] = overrideLine;
  } else {
    lines.splice(blockEndIndex, 0, overrideLine);
  }

  return lines.join('\n');
}

function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    printHelp();
    process.exit(EXIT_OK);
  }

  const checkOnly = args.includes('--check');
  let version;

  try {
    version = getN8nWorkflowVersion();
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exit(EXIT_FAIL);
  }

  const currentContent = readFileSync(WORKSPACE_FILE, 'utf8');
  const nextContent = withSyncedOverride(currentContent, version);

  if (currentContent === nextContent) {
    process.stdout.write(`n8n-workflow override is up to date (${version}).\n`);
    process.exit(EXIT_OK);
  }

  if (checkOnly) {
    process.stderr.write(
      `n8n-workflow override in pnpm-workspace.yaml is out of date, expected ${version}.\n` +
        'Run "pnpm run fix:n8n-workflow" to update it.\n',
    );
    process.exit(EXIT_FAIL);
  }

  writeFileSync(WORKSPACE_FILE, nextContent);
  process.stdout.write(`Updated n8n-workflow override to ${version}.\n`);
  process.exit(EXIT_OK);
}

main();
