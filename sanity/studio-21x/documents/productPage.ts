import {RocketIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const PRODUCT_PAGE_21X_ID = 'productPage21x'

/** An icon name the page draws (fresh, sms, voice, consent, ...); a new icon is added in code first. */
const icon = defineField({name: 'icon', title: 'Icon', type: 'string', description: 'Icon name drawn by the page, such as "sms".'})

/** A small card: name or title, a line of text and its icon. */
const item = (name: string) => ({
  type: 'object',
  name,
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'text', title: 'Text', type: 'string'}),
    icon,
  ],
  preview: {select: {title: 'title', subtitle: 'text'}},
})

const strings = (name: string, title: string, description?: string) =>
  defineField({name, title, type: 'array', of: [{type: 'string'}], description})

/** A title with the green 21X mark in it: start, mark, end. */
const markedTitle = defineField({
  name: 'title',
  title: 'Title',
  type: 'object',
  description: 'The words before and after the green 21X mark.',
  fields: [
    defineField({name: 'start', title: 'Before the mark', type: 'string'}),
    defineField({name: 'mark', title: 'Mark', type: 'string', initialValue: '21X'}),
    defineField({name: 'end', title: 'After the mark', type: 'string'}),
  ],
})

/** The start of each of the four steps: number, label, title and the line under it. */
const stepFields = [
  defineField({name: 'step', title: 'Step number', type: 'string', description: 'Such as "01".'}),
  defineField({name: 'label', title: 'Label', type: 'string'}),
  defineField({name: 'title', title: 'Title', type: 'string'}),
  defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 2}),
]

/** The Product page (21xai.com/product, formerly How it Works). */
export const productPage21x = defineType({
  name: 'productPage21x',
  title: 'Product',
  type: 'document',
  icon: RocketIcon,
  groups: [
    {name: 'top', title: 'Hero and steps', default: true},
    {name: 'steps', title: 'The four steps'},
    {name: 'end', title: 'Guardrails and closing'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'top',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        markedTitle,
        defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 3}),
        defineField({
          name: 'stats',
          title: 'Numbers',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'heroStat',
              fields: [
                defineField({name: 'value', title: 'Number', type: 'string'}),
                defineField({name: 'label', title: 'Label', type: 'string'}),
              ],
              preview: {select: {title: 'value', subtitle: 'label'}},
            },
          ],
        }),
        defineField({name: 'sourcesLabel', title: 'Lead sources label', type: 'string'}),
        strings('sources', 'Lead sources'),
        defineField({name: 'coreLabel', title: 'Label under the 21X mark', type: 'string', initialValue: 'AI agent'}),
        defineField({name: 'outcomesLabel', title: 'Outcomes label', type: 'string'}),
        strings('outcomes', 'Outcomes'),
      ],
    }),
    defineField({
      name: 'crms',
      title: 'CRM logos',
      type: 'object',
      group: 'top',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'logos', title: 'Logos', type: 'array', of: [{type: 'logoItem'}]}),
        defineField({name: 'more', title: 'Line after the logos', type: 'string'}),
      ],
    }),
    defineField({
      name: 'steps',
      title: 'How it works',
      type: 'object',
      group: 'top',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 2}),
        defineField({name: 'items', title: 'Steps', type: 'array', of: [item('productStep')], validation: (Rule) => Rule.max(4)}),
      ],
    }),
    defineField({
      name: 'capture',
      title: '01 Capture',
      type: 'object',
      group: 'steps',
      options: {collapsible: true, collapsed: true},
      fields: [
        ...stepFields,
        strings('points', 'Points'),
        defineField({name: 'inboxTitle', title: 'Inbox title', type: 'string'}),
        defineField({name: 'inboxNote', title: 'Inbox note', type: 'string'}),
        defineField({
          name: 'inbox',
          title: 'Inbox rows',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'inboxRow',
              fields: [
                defineField({name: 'source', title: 'Source', type: 'string'}),
                defineField({name: 'detail', title: 'Detail', type: 'string'}),
                defineField({name: 'status', title: 'Status', type: 'string'}),
                icon,
              ],
              preview: {select: {title: 'source', subtitle: 'status'}},
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'converse',
      title: '02 Converse',
      type: 'object',
      group: 'steps',
      options: {collapsible: true, collapsed: true},
      fields: [
        ...stepFields,
        defineField({name: 'channels', title: 'Channels', type: 'array', of: [item('productChannel')]}),
        defineField({name: 'engineLabel', title: 'Under the hood label', type: 'string'}),
        strings('engine', 'Under the hood'),
      ],
    }),
    defineField({
      name: 'decide',
      title: '03 Decide',
      type: 'object',
      group: 'steps',
      options: {collapsible: true, collapsed: true},
      fields: [
        ...stepFields,
        defineField({name: 'signalsLabel', title: 'Signals label', type: 'string'}),
        defineField({name: 'signals', title: 'Signals', type: 'array', of: [item('productSignal')]}),
        defineField({
          name: 'live',
          title: 'Live card',
          type: 'object',
          fields: [
            defineField({name: 'head', title: 'Header', type: 'string'}),
            defineField({name: 'message', title: 'Customer message', type: 'string'}),
            defineField({name: 'nextLabel', title: 'Next action label', type: 'string'}),
            defineField({name: 'next', title: 'Next action', type: 'string'}),
            defineField({
              name: 'rows',
              title: 'Rows',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'liveRow',
                  fields: [
                    defineField({name: 'label', title: 'Label', type: 'string'}),
                    defineField({name: 'value', title: 'Value', type: 'string'}),
                  ],
                  preview: {select: {title: 'label', subtitle: 'value'}},
                },
              ],
            }),
          ],
        }),
        defineField({name: 'actionsLabel', title: 'Actions label', type: 'string'}),
        strings('actions', 'Actions'),
      ],
    }),
    defineField({
      name: 'engage',
      title: '04 Engage and sync',
      type: 'object',
      group: 'steps',
      options: {collapsible: true, collapsed: true},
      fields: [
        ...stepFields,
        defineField({
          name: 'timeline',
          title: 'Timeline',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'timelineStep',
              fields: [
                defineField({name: 'title', title: 'Title', type: 'string'}),
                defineField({name: 'time', title: 'Time', type: 'string'}),
                defineField({name: 'text', title: 'Text', type: 'string'}),
              ],
              preview: {select: {title: 'title', subtitle: 'time'}},
            },
          ],
        }),
        defineField({name: 'recordTitle', title: 'CRM record title', type: 'string'}),
        defineField({name: 'recordSynced', title: 'CRM record status', type: 'string'}),
        defineField({
          name: 'record',
          title: 'CRM record rows',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'recordRow',
              fields: [
                defineField({name: 'label', title: 'Label', type: 'string'}),
                defineField({name: 'value', title: 'Value', type: 'string'}),
              ],
              preview: {select: {title: 'label', subtitle: 'value'}},
            },
          ],
        }),
        defineField({name: 'note', title: 'Note', type: 'string'}),
      ],
    }),
    defineField({
      name: 'guardrails',
      title: 'Guardrails',
      type: 'object',
      group: 'end',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 3}),
        defineField({name: 'items', title: 'Guardrails', type: 'array', of: [item('guardrail')]}),
        defineField({name: 'note', title: 'Note', type: 'string'}),
      ],
    }),
    defineField({
      name: 'cta',
      title: 'Closing call to action',
      type: 'object',
      group: 'end',
      fields: [markedTitle, defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 2})],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Product'})},
})
