import js from '@eslint/js'
import boundaries from 'eslint-plugin-boundaries'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

const ELEMENTS = [
  { type: 'app', pattern: 'src/app' },
  { type: 'pages', pattern: 'src/pages' },
  { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
  { type: 'ui', pattern: 'src/components/ui' },
  { type: 'layout', pattern: 'src/components/layout' },
  { type: 'content', pattern: 'src/content' },
  { type: 'hooks', pattern: 'src/hooks' },
  { type: 'lib', pattern: 'src/lib' },
  { type: 'assets', pattern: 'src/assets' },
  { type: 'styles', pattern: 'src/styles' },
]

// Entry files are not folder elements, so they are classified as files.
// entry-server.jsx is the build-time prerender entry (scripts/prerender.js).
const FILES = [
  { category: 'entry', pattern: 'src/main.jsx' },
  { category: 'server-entry', pattern: 'src/entry-server.jsx' },
]

function allowTo(...types) {
  return types.map((type) => ({ to: { element: { type } } }))
}

// Features are only reachable through their public index.js (PROJECT_CONTEXT §5).
const FEATURE_PUBLIC_API = { to: { element: { type: 'feature', fileInternalPath: 'index.js' } } }

const DEPENDENCY_POLICIES = [
  { from: { file: { categories: 'entry' } }, allow: allowTo('app', 'content', 'styles') },
  { from: { file: { categories: 'server-entry' } }, allow: allowTo('app', 'content', 'lib') },
  { from: { element: { type: 'app' } }, allow: allowTo('pages', 'layout', 'hooks', 'lib') },
  {
    from: { element: { type: 'pages' } },
    allow: [FEATURE_PUBLIC_API, ...allowTo('layout', 'ui', 'content', 'hooks', 'lib')],
  },
  {
    from: { element: { type: 'feature' } },
    allow: allowTo('ui', 'layout', 'content', 'hooks', 'lib', 'assets'),
  },
  {
    from: { element: { type: 'layout' } },
    allow: allowTo('ui', 'content', 'hooks', 'lib', 'assets'),
  },
  { from: { element: { type: 'ui' } }, allow: allowTo('hooks', 'lib', 'assets') },
  { from: { element: { type: 'hooks' } }, allow: allowTo('lib') },
  { from: { element: { type: 'content' } }, allow: allowTo('assets') },
]

export default [
  { ignores: ['dist', 'dist-ssr', 'node_modules'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ['*.config.js', 'eslint/**/*.cjs', 'scripts/**/*.js'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['eslint/**/*.cjs'],
    languageOptions: { sourceType: 'commonjs' },
  },
  {
    files: ['src/**/*.{js,jsx}'],
    ...reactHooks.configs.flat['recommended-latest'],
  },
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { './eslint/alias-resolver.cjs': {} },
      'boundaries/elements': ELEMENTS,
      'boundaries/files': FILES,
    },
    rules: {
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          message:
            'Import from "{{ from.element.type }}" to "{{ to.element.type }}" breaks the dependency direction in PROJECT_CONTEXT.md §5.',
          policies: DEPENDENCY_POLICIES,
        },
      ],
      // Catches arbitrary Tailwind values such as `mt-[37px]` or `basis-[85%]` in class strings
      // (PROJECT_CONTEXT.md §8). Add a token or an @utility in src/styles/index.css instead.
      'no-restricted-syntax': [
        'error',
        ...['Literal[value=/-\\[/]', 'TemplateElement[value.raw=/-\\[/]'].map((selector) => ({
          selector,
          message:
            'Arbitrary Tailwind values are not allowed (PROJECT_CONTEXT.md §8). Use a token or an @utility in src/styles/index.css.',
        })),
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['../../*'],
              message: 'Use the @/ alias for imports across folders (PROJECT_CONTEXT.md §5).',
            },
          ],
        },
      ],
    },
  },
]
