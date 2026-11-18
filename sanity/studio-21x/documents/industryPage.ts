import {EarthGlobeIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {headingFields, hiddenField, pathField, twoLines} from '../fields'

/**
 * One document per industry page (Sports, Private Aviation, Mortgage and Real Estate, Private and Public Education,
 * Insurance, and Home Services when it is built). The menu, footer, homepage cards and sitemap follow these documents.
 */
export const industryPage = defineType({
  name: 'industryPage',
  title: 'Industry page',
  type: 'document',
  icon: EarthGlobeIcon,
  groups: [
    {name: 'page', title: 'Page', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'sections', title: 'Sections'},
    {name: 'examples', title: 'Examples'},
    {name: 'seo', title: 'SEO'},
  ],
  orderings: [{title: 'Menu order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', group: 'page', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'slug',
      title: 'Address',
      type: 'slug',
      group: 'page',
      description: 'The page lives at 21xai.com/<address>, such as "sports". Changing it needs a redirect from the old address.',
      options: {source: 'name'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'short', title: 'Name in the hero badge', type: 'string', group: 'page', description: 'Only when it differs from the name, such as "Sports powered by GameAbove".'}),
    defineField({name: 'order', title: 'Menu order', type: 'number', group: 'page'}),
    defineField({name: 'hidden', title: 'Hide from the menu and footer', type: 'boolean', initialValue: false, group: 'page'}),
    {...pathField('icon', 'Icon', 'image'), group: 'page'},
    defineField({name: 'menuText', title: 'Menu line', type: 'string', group: 'page', description: 'Under the name in the Industries menu.'}),
    defineField({name: 'summary', title: 'Homepage card text', type: 'text', rows: 3, group: 'page'}),
    defineField({name: 'featured', title: 'Full card on the homepage', type: 'boolean', group: 'page', description: 'Off puts it under "Built for More".'}),
    defineField({
      name: 'agent',
      title: 'Try the AI agent',
      type: 'object',
      group: 'page',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'buttonLabel', title: 'Button label', type: 'string', description: 'Such as "Talk to the Sports agent".'}),
        defineField({name: 'tag', title: 'Agent tag in the form', type: 'string', description: 'Such as TA:6a5647…; empty uses the general demo agent.'}),
      ],
    }),
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        twoLines('lines', 'Headline'),
        defineField({name: 'subtitle', title: 'Line under the headline', type: 'text', rows: 3}),
        defineField({name: 'video', title: 'Background video', type: 'heroVideo'}),
        defineField({name: 'scenes', title: 'Live cards', type: 'array', of: [{type: 'channelExchange'}], description: 'One per 4-second scene of the loop.'}),
        twoLines('closing', 'Closing lines'),
      ],
    }),
    defineField({
      name: 'metrics',
      title: 'Metrics row',
      type: 'object',
      group: 'sections',
      fields: [...headingFields(false), defineField({name: 'items', title: 'Numbers', type: 'array', of: [{type: 'metricItem'}], validation: (Rule) => Rule.max(4)})],
    }),
    defineField({
      name: 'customers',
      title: 'Customer logos',
      type: 'object',
      group: 'sections',
      fields: [
        ...headingFields(false),
        defineField({name: 'logos', title: 'Logos', type: 'array', of: [{type: 'string'}], description: 'Names from the homepage logo list.'}),
        defineField({name: 'mark', title: 'End the title with the 21X mark', type: 'boolean', initialValue: true}),
        hiddenField(),
      ],
    }),
    defineField({
      name: 'useCases',
      title: 'Use cases',
      type: 'object',
      group: 'sections',
      fields: [
        ...headingFields(),
        defineField({name: 'tabs', title: 'Tabs', type: 'array', of: [{type: 'useCaseTab'}]}),
        defineField({
          name: 'photos',
          title: 'Photos',
          type: 'array',
          description: 'Photo 1 on the first two tabs, photo 2 on the others.',
          validation: (Rule) => Rule.length(2),
          of: [
            {
              type: 'object',
              name: 'useCasePhoto',
              fields: [
                pathField('src', 'Photo', 'image'),
                defineField({name: 'alt', title: 'Description', type: 'string'}),
                defineField({name: 'position', title: 'Crop position', type: 'string', description: 'CSS object-position, such as "50% 30%".'}),
              ],
              preview: {select: {title: 'alt', subtitle: 'src'}},
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'story',
      title: 'Industry story',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({
          name: 'style',
          title: 'Artwork',
          type: 'string',
          options: {list: ['tickets', 'road', 'passes', 'moments', 'notes']},
          description: 'The drawing the steps sit on; a new one is built in code.',
        }),
        ...headingFields(),
        defineField({name: 'person', title: 'Customer name', type: 'string'}),
        defineField({name: 'moments', title: 'Steps', type: 'array', of: [{type: 'storyMoment'}]}),
        defineField({name: 'route', title: 'Route', type: 'array', of: [{type: 'string'}], description: 'Road and passes artwork only, such as the airports.'}),
      ],
    }),
    defineField({
      name: 'results',
      title: 'Results',
      type: 'object',
      group: 'sections',
      fields: [
        ...headingFields(false),
        defineField({name: 'first', title: 'Customer story first', type: 'string', description: 'The industry of the story that leads the row.'}),
      ],
    }),
    defineField({
      name: 'conversations',
      title: 'Examples (Voice, RCS, SMS)',
      type: 'object',
      group: 'examples',
      fields: [
        ...headingFields(),
        defineField({
          name: 'items',
          title: 'Cards',
          type: 'array',
          of: [{type: 'conversationCard'}],
          description: 'Voice, RCS and SMS, each with its 9:16 video (Khalid, 11/17).',
          validation: (Rule) => Rule.length(3),
        }),
        hiddenField(),
      ],
    }),
    defineField({
      name: 'voiceDemo',
      title: 'Featured voice demo',
      type: 'object',
      group: 'examples',
      description: 'Shown when the switch in Site settings is on.',
      options: {collapsible: true, collapsed: true},
      fields: [
        pathField('src', 'Recording', 'audio', 'For example /audio/voice-demos/sports.mp3'),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'text', title: 'Text', type: 'text', rows: 2}),
        defineField({name: 'sample', title: 'Sample recording', type: 'boolean', description: 'Marks a stand-in until the real call is in.'}),
      ],
    }),
    defineField({name: 'securityTitle', title: 'Security section title', type: 'string', group: 'sections', description: 'Empty uses the homepage title.'}),
    defineField({
      name: 'cta',
      title: 'Closing call to action',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string', description: 'Empty uses "See what 21X can do for your team".'}),
        defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 2}),
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
    defineField({name: 'keywords', title: 'Keywords', type: 'array', of: [{type: 'string'}], group: 'seo', options: {layout: 'tags'}}),
  ],
  preview: {
    select: {title: 'name', slug: 'slug.current', hidden: 'hidden'},
    prepare: ({title, slug, hidden}) => ({title: hidden ? `${title} (hidden)` : title, subtitle: slug ? `/${slug}` : ''}),
  },
})
