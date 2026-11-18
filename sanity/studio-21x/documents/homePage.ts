import {HomeIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {headingFields, twoLines} from '../fields'

export const HOME_PAGE_21X_ID = 'homePage21x'

/**
 * The 21X homepage. The old homePage document stays for the record but no longer shows on the site.
 * The animated product demo (Meet 21X dashboard) stays in code: its rows are artwork more than copy.
 */
export const homePage21x = defineType({
  name: 'homePage21x',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'sections', title: 'Sections'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        twoLines('lines', 'Headline'),
        defineField({name: 'subtitle', title: 'Line under the headline', type: 'text', rows: 2}),
        defineField({name: 'primaryCta', title: 'Main button', type: 'ctaLink'}),
        defineField({name: 'secondaryCta', title: 'Second button', type: 'ctaLink', description: 'Shown when the live call pill is off.'}),
        defineField({name: 'video', title: 'Background video', type: 'heroVideo'}),
        defineField({name: 'film', title: 'Full 21X film', type: 'videoWithPoster', description: 'Opened by "Watch the video".'}),
        defineField({
          name: 'scenes',
          title: 'Live cards',
          type: 'array',
          of: [{type: 'channelExchange'}],
          description: 'One per 4-second industry scene of the loop, in the order of the video.',
        }),
        defineField({name: 'introSeconds', title: 'Opening seconds before the first card', type: 'number', initialValue: 4}),
        twoLines('closing', 'Closing lines', 'Over the 21X opening and the globe at the end.'),
      ],
    }),
    defineField({
      name: 'customers',
      title: 'Customer logos',
      type: 'array',
      group: 'sections',
      of: [{type: 'logoItem'}],
    }),
    defineField({
      name: 'industries',
      title: 'Industries',
      type: 'object',
      group: 'sections',
      description: 'The cards come from the industry pages.',
      fields: headingFields(),
    }),
    defineField({
      name: 'story',
      title: 'Better conversations',
      type: 'object',
      group: 'sections',
      fields: [
        ...headingFields(),
        defineField({name: 'cards', title: 'Cards', type: 'array', of: [{type: 'storyCard'}], validation: (Rule) => Rule.max(4)}),
        defineField({name: 'footnote', title: 'Footnote', type: 'string'}),
      ],
    }),
    defineField({
      name: 'results',
      title: 'Results',
      type: 'object',
      group: 'sections',
      fields: [
        ...headingFields(false),
        defineField({name: 'numbers', title: 'Key numbers', type: 'array', of: [{type: 'metricItem'}], validation: (Rule) => Rule.max(4)}),
        defineField({name: 'stories', title: 'Customer stories', type: 'array', of: [{type: 'customerStory'}]}),
      ],
    }),
    defineField({
      name: 'product',
      title: 'Meet 21X',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 2}),
        defineField({name: 'tabs', title: 'Tabs', type: 'array', of: [{type: 'string'}]}),
        defineField({
          name: 'captions',
          title: 'Captions',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'productCaption',
              fields: [
                defineField({name: 'title', title: 'Title', type: 'string'}),
                defineField({name: 'text', title: 'Text', type: 'string'}),
              ],
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'build',
      title: 'Two ways to build',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 2}),
        defineField({
          name: 'offerings',
          title: 'Offers',
          type: 'array',
          validation: (Rule) => Rule.max(2),
          of: [
            {
              type: 'object',
              name: 'offering',
              fields: [
                defineField({name: 'tag', title: 'Tag', type: 'string'}),
                defineField({
                  name: 'tagTone',
                  title: 'Tag color',
                  type: 'string',
                  options: {list: ['green', 'blue'], layout: 'radio', direction: 'horizontal'},
                }),
                defineField({name: 'name', title: 'Name', type: 'string'}),
                defineField({name: 'tagline', title: 'Tagline', type: 'string'}),
                defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
                defineField({name: 'points', title: 'Points', type: 'array', of: [{type: 'string'}]}),
                defineField({name: 'link', title: 'Link', type: 'ctaLink'}),
              ],
              preview: {select: {title: 'name', subtitle: 'tag'}},
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'security',
      title: 'Security and compliance',
      type: 'object',
      group: 'sections',
      description: 'Also shown on Product and the industry pages.',
      fields: [...headingFields(false), defineField({name: 'badges', title: 'Badges', type: 'array', of: [{type: 'securityBadge'}]})],
    }),
    defineField({
      name: 'cta',
      title: 'Closing call to action',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'subtitleStart', title: 'Line before the 21X mark', type: 'string'}),
        defineField({name: 'subtitleEnd', title: 'Line after the 21X mark', type: 'string'}),
        defineField({name: 'footnote', title: 'Footnote', type: 'string'}),
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Homepage'})},
})
