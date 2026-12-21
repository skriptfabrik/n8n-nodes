export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'references-empty': [2, 'never'],
  },
  parserPreset: {
    parserOpts: {
      // Overriding parserOpts drops the conventional preset's patterns, so allow `type(scope)!:` headers again
      headerPattern: /^(\w*)(?:\((.*)\))?!?: (.*)$/,
      breakingHeaderPattern: /^(\w*)(?:\((.*)\))?!: (.*)$/,
      issuePrefixes: ['#', 'DWBN-', 'INTERN-', 'LAA-', 'N8N-'],
    },
  },
};
