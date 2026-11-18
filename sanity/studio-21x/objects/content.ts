import {BarChartIcon, LinkIcon, LockIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {pathField} from '../fields'

/** A number with its mini bar chart: the homepage results and the metrics row under each industry hero. */
export const metricItem = defineType({
  name: 'metricItem',
  title: 'Number',
  type: 'object',
  icon: BarChartIcon,
  fields: [
    defineField({name: 'value', title: 'Number', type: 'string', description: 'Such as "78%" or "<1 sec".', validation: (Rule) => Rule.required()}),
    defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'bars',
      title: 'Bar chart',
      type: 'string',
      initialValue: 'rising',
      options: {
        list: [
          {title: 'Rising', value: 'rising'},
          {title: 'Growing', value: 'growing'},
          {title: 'Falling', value: 'falling'},
          {title: 'Steady', value: 'steady'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
    defineField({
      name: 'source',
      title: 'Source',
      type: 'object',
      description: 'Kept for the record; not linked on the page for now (Khalid, 11/12).',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'name', title: 'Name', type: 'string'}),
        defineField({name: 'url', title: 'Link', type: 'url'}),
      ],
    }),
  ],
  preview: {select: {title: 'value', subtitle: 'label'}},
})

/** A seal in the security and compliance row. */
export const securityBadge = defineType({
  name: 'securityBadge',
  title: 'Security badge',
  type: 'object',
  icon: LockIcon,
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'text', title: 'Text', type: 'string'}),
    pathField('seal', 'Seal image', 'image', 'For example /assets/21x/compliance/gdpr.png'),
    defineField({name: 'sealAlt', title: 'Seal description', type: 'string', description: 'For screen readers.'}),
    defineField({
      name: 'hidden',
      title: 'Hide on the site',
      type: 'boolean',
      initialValue: false,
      description: 'SOC 2 Type II stays hidden for now (Khalid, 11/17).',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'text', hidden: 'hidden'},
    prepare: ({title, subtitle, hidden}) => ({title: hidden ? `${title} (hidden)` : title, subtitle}),
  },
})

/** A customer story card (off across the site for now, Khalid 11/11; kept for when they come back). */
export const customerStory = defineType({
  name: 'customerStory',
  title: 'Customer story',
  type: 'object',
  fields: [
    defineField({name: 'industry', title: 'Industry', type: 'string'}),
    defineField({name: 'value', title: 'Figure', type: 'string', description: 'Such as "60%".'}),
    defineField({name: 'result', title: 'Result', type: 'string'}),
    defineField({name: 'quote', title: 'Quote', type: 'text', rows: 4}),
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'role', title: 'Role or company', type: 'string'}),
    defineField({name: 'initials', title: 'Initials', type: 'string'}),
    defineField({name: 'avatarColor', title: 'Avatar color', type: 'string', description: 'Hex, such as #eaf1fe.'}),
  ],
  preview: {select: {title: 'name', subtitle: 'result'}},
})

/** The 4 story cards of "Better conversations. More opportunities." on the homepage. */
export const storyCard = defineType({
  name: 'storyCard',
  title: 'Story card',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Title (two lines)', type: 'array', of: [{type: 'string'}], validation: (Rule) => Rule.length(2)}),
    defineField({name: 'body', title: 'Caption (two lines)', type: 'array', of: [{type: 'string'}], validation: (Rule) => Rule.length(2)}),
    defineField({name: 'color', title: 'Card color', type: 'string', description: 'Hex, from deep purple to the 21X green.'}),
    defineField({name: 'description', title: 'Scene description', type: 'text', rows: 2, description: 'Read out by screen readers.'}),
    defineField({name: 'painPoint', title: 'Pain point', type: 'string'}),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}) => ({title: Array.isArray(title) ? title.join(' ') : 'Story card'}),
  },
})

/** A call to action button. */
export const ctaLink = defineType({
  name: 'ctaLink',
  title: 'Button',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'href', title: 'Link', type: 'string', description: 'A page ("/contact") or a full URL.'}),
  ],
  preview: {select: {title: 'label', subtitle: 'href'}},
})
