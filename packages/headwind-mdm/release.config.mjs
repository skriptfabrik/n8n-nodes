import { formatIssueUrl } from 'conventional-changelog-conventionalcommits';
import { basename } from 'node:path';

const nodeName = basename(import.meta.dirname);

/**
 * @type {import('semantic-release').GlobalConfig}
 */
export default {
  tagFormat: nodeName + '-${version}',
  plugins: [
    [
      '@semantic-release/commit-analyzer',
      {
        preset: 'conventionalcommits',
        releaseRules: [
          { breaking: true, scope: false, release: 'major' },
          { breaking: true, scope: '*', release: false },
          { breaking: true, scope: nodeName, release: 'major' },
          { revert: true, scope: false, release: 'patch' },
          { revert: true, scope: '*', release: false },
          { revert: true, scope: nodeName, release: 'patch' },
          { type: 'feat', scope: false, release: 'minor' },
          { type: 'feat', scope: '*', release: false },
          { type: 'feat', scope: nodeName, release: 'minor' },
          { type: 'fix', scope: false, release: 'patch' },
          { type: 'fix', scope: '*', release: false },
          { type: 'fix', scope: nodeName, release: 'patch' },
          { type: 'perf', scope: false, release: 'patch' },
          { type: 'perf', scope: '*', release: false },
          { type: 'perf', scope: nodeName, release: 'patch' },
        ],
      },
    ],
    [
      '@semantic-release/release-notes-generator',
      {
        preset: 'conventionalcommits',
        presetConfig: {
          issuePrefixes: ['#', 'DWBN-', 'INTERN-', 'LAA-', 'N8N-'],
          formatIssueUrl: (context, reference) =>
            reference.prefix === '#'
              ? formatIssueUrl(context, reference)
              : `https://skriptfabrik.atlassian.net/browse/${reference.prefix}${reference.issue}`,
          ignoreCommits: /bump n8n-(nodes-base|workflow) version/,
          scope: [nodeName],
          types: [
            {
              type: 'breaking',
              section: '💥 Breaking Changes',
            },
            {
              type: 'ci',
              section: '👷 Continuous Integration',
              effect: 'hidden',
            },
            {
              type: 'feat',
              section: '✨ New Features',
            },
            {
              type: 'fix',
              section: '🐛 Bug Fixes',
            },
            {
              type: 'chore',
              section: '🔨 Maintenance and Housekeeping',
              effect: 'hidden',
            },
            {
              type: 'docs',
              section: '📝 Documentation Changes',
              effect: 'hidden',
            },
            {
              type: 'refactor',
              section: '♻️ Refactorings',
              effect: 'hidden',
            },
            {
              type: 'perf',
              section: '🚀 Performance Improvements',
            },
            {
              type: 'style',
              section: '🎨 Improvements to Structure and Style',
              effect: 'hidden',
            },
            {
              type: 'test',
              section: '✅ Changes to Test Assets',
              effect: 'hidden',
            },
          ],
        },
        writerOpts: {
          // use the git tag instead of the plain version as release heading
          finalizeContext: (context) => ({
            ...context,
            version: context.currentTag,
          }),
        },
      },
    ],
    [
      '@semantic-release/changelog',
      {
        changelogTitle: '# Changelog',
      },
    ],
    [
      '@semantic-release/npm',
      {
        tarballDir: 'dist',
      },
    ],
    // Because @semantic-release/git is not able to use SSH to push we use exec here, see https://github.com/semantic-release/git/issues/422
    [
      '@semantic-release/exec',
      {
        prepareCmd: [
          // format the changelog to match the project style (e.g. '-' instead of '*' list bullets)
          'prettier --write --ignore-path= CHANGELOG.md',
          'git add --force --ignore-errors package.json CHANGELOG.md',
          'git commit -m "chore(release): ${nextRelease.gitTag}"',
          'git push --tags origin HEAD:${branch.name}',
          'echo "Prepared Git release: ${nextRelease.gitTag}"',
        ].join(' && '),
      },
    ],
    [
      '@semantic-release/github',
      {
        assets: 'dist/*.tgz',
        // disable commenting issues/pull requests, see https://github.com/semantic-release/github/issues/1017
        successCommentCondition: false,
        failCommentCondition: false,
        labels: false,
        releasedLabels: false,
        releaseNameTemplate: '<%= nextRelease.gitTag %>',
      },
    ],
  ],
};
