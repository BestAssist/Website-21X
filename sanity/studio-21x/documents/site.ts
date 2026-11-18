import {CogIcon, MenuIcon, ThListIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const SITE_SETTINGS_ID = 'siteSettings'
export const SITE_HEADER_21X_ID = 'siteHeader21x'
export const SITE_FOOTER_21X_ID = 'siteFooter21x'

/** What every page shares: the live call pill, the main links, the award line and the switches. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'main', title: 'Main', default: true},
    {name: 'switches', title: 'Switches'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'liveCall',
      title: 'Live call pill',
      type: 'object',
      group: 'main',
      description: 'The phone field with the green button, in the heroes and under the industry examples.',
      fields: [
        defineField({name: 'show', title: 'Show the pill', type: 'boolean', initialValue: true, description: 'Off brings back the "Hear a live AI call" button.'}),
        defineField({name: 'buttonLabel', title: 'Button label', type: 'string'}),
      ],
    }),
    defineField({
      name: 'links',
      title: 'Main links',
      type: 'object',
      group: 'main',
      fields: [
        defineField({name: 'contact', title: 'Talk to our team', type: 'string', initialValue: '/contact'}),
        defineField({name: 'liveCall', title: 'Live demo', type: 'string', initialValue: '/try'}),
        defineField({name: 'signIn', title: 'Sign in', type: 'url'}),
      ],
    }),
    defineField({
      name: 'award',
      title: 'Award line',
      type: 'object',
      group: 'main',
      description: 'Under "The results speak for themselves" on the homepage and the industry pages.',
      fields: [
        defineField({name: 'by', title: 'From', type: 'string'}),
        defineField({name: 'title', title: 'Award', type: 'string'}),
      ],
    }),
    defineField({name: 'showVoiceDemos', title: 'Featured voice demo on the industry pages', type: 'boolean', initialValue: false, group: 'switches'}),
    defineField({name: 'showAgentButtons', title: '"Talk to the ... agent" on the industry pages', type: 'boolean', initialValue: true, group: 'switches'}),
    defineField({name: 'showAgentPicker', title: 'Industry buttons on Try the AI', type: 'boolean', initialValue: true, group: 'switches'}),
    defineField({name: 'showCustomerStories', title: 'Customer story cards', type: 'boolean', initialValue: false, group: 'switches'}),
    defineField({
      name: 'seo',
      title: 'Default SEO',
      type: 'seo',
      group: 'seo',
      description: 'Used by any page without its own title and description.',
    }),
    defineField({name: 'shareImage', title: 'Share image', type: 'image', group: 'seo', description: 'Shown when a link to the site is shared (1200 × 630).'}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})

/** The header of the new design (the old siteHeader is only read by the legal pages). */
export const siteHeader21x = defineType({
  name: 'siteHeader21x',
  title: 'Header',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({name: 'nav', title: 'Menu', type: 'array', of: [{type: 'navGroup'}]}),
    defineField({name: 'signIn', title: 'Sign in', type: 'ctaLink'}),
    defineField({name: 'liveDemo', title: 'Featured button', type: 'ctaLink', description: 'Live demo, to the Try the AI page.'}),
  ],
  preview: {prepare: () => ({title: 'Header'})},
})

/** The footer of the new design. */
export const siteFooter21x = defineType({
  name: 'siteFooter21x',
  title: 'Footer',
  type: 'document',
  icon: ThListIcon,
  fields: [
    defineField({name: 'tagline', title: 'Tagline', type: 'string'}),
    defineField({
      name: 'contacts',
      title: 'Contact lines',
      type: 'array',
      of: [{type: 'ctaLink'}],
      description: 'Leave the link empty for plain text (the address).',
    }),
    defineField({
      name: 'columns',
      title: 'Link columns',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'footerColumn',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'links', title: 'Links', type: 'array', of: [{type: 'navItem'}]}),
          ],
          preview: {select: {title: 'title'}},
        },
      ],
    }),
    defineField({name: 'legal', title: 'Legal links', type: 'array', of: [{type: 'navItem'}]}),
  ],
  preview: {prepare: () => ({title: 'Footer'})},
})
