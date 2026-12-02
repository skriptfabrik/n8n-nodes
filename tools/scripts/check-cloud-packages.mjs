import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const EXIT_OK = 0;
const EXIT_FAIL = 1;
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPT_DIR, '..', '..');
const PACKAGES_DIR = join(REPO_ROOT, 'packages');
const SCAN_SCRIPT = 'scan-community-package .';

function printHelp() {
  process.stdout.write(
    `Check that every workspace package is set up for n8n Cloud verification.
 Each packages/*/package.json must set "n8n.strict" to true and define a
 "scan" script that runs "${SCAN_SCRIPT}".
 Usage:
   node tools/scripts/check-cloud-packages.mjs
 Options:
   --help, -h   Show this help message
 `,
  );
}

function getWorkspacePackages() {
  return readdirSync(PACKAGES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

function checkPackage(name) {
  const packageJsonPath = join(PACKAGES_DIR, name, 'package.json');
  let packageJson;

  try {
    packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8'));
  } catch {
    return [`${packageJsonPath} is missing or not valid JSON`];
  }

  const problems = [];

  if (packageJson.n8n?.strict !== true) {
    problems.push('"n8n.strict" must be true');
  }

  if (packageJson.scripts?.scan !== SCAN_SCRIPT) {
    problems.push(`"scripts.scan" must be "${SCAN_SCRIPT}"`);
  }

  return problems;
}

function main() {
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    printHelp();
    return EXIT_OK;
  }

  let failed = false;

  for (const name of getWorkspacePackages()) {
    const problems = checkPackage(name);

    if (problems.length === 0) {
      process.stdout.write(`✅ ${name}\n`);
      continue;
    }

    failed = true;

    for (const problem of problems) {
      process.stdout.write(
        `::error file=packages/${name}/package.json::${problem}\n`,
      );
    }

    process.stdout.write(`❌ ${name}: ${problems.join(', ')}\n`);
  }

  return failed ? EXIT_FAIL : EXIT_OK;
}

process.exitCode = main();
