import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import starlight from '@astrojs/starlight'
import llmsTxt from 'starlight-llms-txt'
import { viewTransitions } from 'astro-vtbot/starlight-view-transitions'
import { rehypeNormalizeContent } from './rehype.js'

const isProduction = process.env.NODE_ENV === 'production'

export default defineConfig({
  site: 'https://simple-release.js.org',
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeNormalizeContent]
    })
  },
  integrations: [
    starlight({
      title: 'Simple Release',
      description: 'A simple tool to automate version bumps, changelogs, and releases using Conventional Commits.',
      favicon: '/favicon.svg',
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'format-detection',
            content: 'telephone=no'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://simple-release.js.org/og-image.jpg'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:width',
            content: '1200'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:height',
            content: '630'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:type',
            content: 'image/jpeg'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Simple Release: release automation for Conventional Commits'
          }
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://simple-release.js.org/og-image.jpg'
          }
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Simple Release: release automation for Conventional Commits'
          }
        },
        isProduction && {
          tag: 'script',
          attrs: {
            src: 'https://cloud.umami.is/script.js',
            'data-website-id': 'b1c78f43-8e0d-4063-a917-1998fa5dee1e',
            defer: true
          }
        },
        {
          tag: 'meta',
          attrs: {
            name: 'google-site-verification',
            content: 'JbpBLn9A_qAr4OqSunPoFWeahyME9dMplBMUsaOK_I4'
          }
        }
      ].filter(Boolean),
      // Social cards of the pages: full titles and their own images in place of the site-wide one above
      routeMiddleware: './src/route-data.ts',
      social: [
        {
          label: 'GitHub',
          icon: 'github',
          href: 'https://github.com/TrigenSoftware/simple-release'
        }
      ],
      editLink: {
        baseUrl: 'https://github.com/TrigenSoftware/simple-release/edit/main/website/'
      },
      plugins: [
        llmsTxt({
          description: 'Simple Release automates version bumps, changelogs, GitHub releases and npm publishing from a Conventional Commits history, for single packages and monorepos, with a GitHub Action and a JavaScript API.',
          details: [
            '- Most projects run it with the GitHub Action `TrigenSoftware/simple-release-action@v2`: every push opens or updates a release pull request with the version bump and the changelog, and a squash merge of that pull request tags the release, publishes the packages and creates the GitHub release.',
            '- A `.simple-release.json` file in the repository root picks the project type with a query, such as `["@simple-release/pnpm#PnpmWorkspacesProject", { "mode": "fixed" }]`, and the action installs the addons the config names.',
            '- Project types and hostings are addons: `@simple-release/npm` and `@simple-release/pnpm` release single packages and workspaces in fixed or independent mode, `@simple-release/node-gha` releases JavaScript GitHub Actions, and `@simple-release/github` creates GitHub releases and pull requests. With `@simple-release/core` you can script your own pipeline or write an adapter for any other platform.'
          ].join('\n'),
          // A set per way to use it: the action with its config, or the packages behind it
          customSets: [
            {
              label: 'GitHub Action',
              description: 'setting up simple-release-action: the config file, the release workflows, the project types and GitHub releases',
              paths: [
                'getting-started/configuration',
                'github-action/**',
                'project-types/**',
                'hostings/**'
              ]
            },
            {
              label: 'JS API',
              description: 'the packages behind the action, for a custom release pipeline or an adapter of your own',
              paths: ['getting-started/configuration', 'js-api/**']
            }
          ],
          promote: [
            'index',
            'getting-started',
            'getting-started/configuration',
            'github-action',
            'github-action/release-automation',
            'github-action/**',
            'project-types/**',
            'hostings/**'
          ],
          demote: ['getting-started/complete-guide', 'getting-started/agent-skills'],
          // The abridged set keeps the reference: the complete guide teaches Conventional Commits in general
          exclude: ['getting-started/complete-guide']
        }),
        viewTransitions()
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [{
            autogenerate: {
              directory: 'getting-started'
            }
          }]
        },
        {
          label: 'GitHub Action',
          items: [{
            autogenerate: {
              directory: 'github-action'
            }
          }]
        },
        {
          label: 'JS API',
          items: [{
            autogenerate: {
              directory: 'js-api'
            }
          }]
        },
        {
          label: 'Hostings',
          items: [{
            autogenerate: {
              directory: 'hostings'
            }
          }]
        },
        {
          label: 'Project Types',
          items: [{
            autogenerate: {
              directory: 'project-types'
            }
          }]
        }
      ],
      customCss: ['./src/styles/global.css'],
      expressiveCode: {
        themes: ['github-dark-high-contrast', 'github-light-default'],
        frames: {
          extractFileNameFromCode: false
        }
      }
    })
  ]
})
