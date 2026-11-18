import {CommentIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {channelField} from '../fields'

/** One exchange: the customer asks, 21X answers with the next step (the live cards over the hero videos). */
export const channelExchange = defineType({
  name: 'channelExchange',
  title: 'Live card',
  type: 'object',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'industry',
      title: 'Industry',
      type: 'string',
      description: 'Homepage only: the industry of the video scene the card sits on.',
    }),
    channelField(),
    defineField({name: 'ask', title: 'Customer asks', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'answer',
      title: '21X answers',
      type: 'string',
      description: 'The next step, such as "Seats held · Section 112".',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {ask: 'ask', channel: 'channel', industry: 'industry'},
    prepare: ({ask, channel, industry}) => ({title: ask, subtitle: [industry, channel].filter(Boolean).join(' · ')}),
  },
})

/** One step of an industry story (the tickets, road, passes, moments or notes artwork). */
export const storyMoment = defineType({
  name: 'storyMoment',
  title: 'Story step',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Step label',
      type: 'string',
      description: 'Such as "2 days before" or "Size check".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'detail', title: 'Extra detail', type: 'string', description: 'Shown by some artwork, such as "FRI 08:00".'}),
    channelField(),
    defineField({name: 'ask', title: 'Customer asks', type: 'string'}),
    defineField({name: 'answer', title: '21X answers', type: 'string'}),
  ],
  preview: {select: {title: 'label', subtitle: 'ask'}},
})

/** A tab of the use cases section: its points on the left, a live card on the photo. */
export const useCaseTab = defineType({
  name: 'useCaseTab',
  title: 'Tab',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Tab label', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'short', title: 'Short label for phones', type: 'string', description: 'So the tabs fit on one line.'}),
    defineField({
      name: 'items',
      title: 'Points',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'useCasePoint',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 2}),
          ],
        },
      ],
    }),
    defineField({name: 'card', title: 'Live card on the photo', type: 'channelExchange'}),
  ],
  preview: {select: {title: 'label', subtitle: 'card.ask'}},
})

/**
 * One example card: Voice, RCS or SMS, with its 9:16 video under it (Khalid, 11/17). Until the video is in, the
 * frame shows the preview exchange.
 */
export const conversationCard = defineType({
  name: 'conversationCard',
  title: 'Example card',
  type: 'object',
  icon: CommentIcon,
  fields: [
    channelField(),
    defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
    defineField({
      name: 'preview',
      title: 'Preview in the frame',
      type: 'object',
      description: 'Shown in the 9:16 frame until the video is in.',
      fields: [
        defineField({name: 'ask', title: 'Customer asks', type: 'string'}),
        defineField({name: 'answer', title: '21X answers', type: 'string'}),
      ],
    }),
    defineField({name: 'video', title: '9:16 video', type: 'videoWithPoster'}),
  ],
  preview: {select: {title: 'title', subtitle: 'channel'}},
})
