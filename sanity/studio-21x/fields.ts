import {defineField} from 'sanity'

/**
 * Field helpers shared by the 21X schemas, so every page asks for paths, channels and short lines the same way.
 */

export const CHANNELS = [
  {title: 'Voice', value: 'Voice'},
  {title: 'SMS', value: 'SMS'},
  {title: 'RCS', value: 'RCS'},
  {title: 'Email', value: 'Email'},
]

/** A file the site serves itself ("/videos/...", "/assets/21x/...") or a full https URL. */
export function pathOrUrl(value: unknown, extensions?: RegExp): true | string {
  if (typeof value !== 'string' || value.trim() === '') return true
  const v = value.trim()
  if (!v.startsWith('/') && !/^https?:\/\//i.test(v)) return 'Starts with "/" (a file on the site) or https://'
  if (extensions && !extensions.test(v.split('?')[0])) return 'Not a supported file type'
  return true
}

export const VIDEO_FILE = /\.(mp4|webm|mov)$/i
export const IMAGE_FILE = /\.(jpe?g|png|webp|avif|svg|gif)$/i
export const AUDIO_FILE = /\.(mp3|m4a|wav)$/i

export const pathField = (
  name: string,
  title: string,
  kind: 'video' | 'image' | 'audio',
  description?: string,
) =>
  defineField({
    name,
    title,
    type: 'string',
    description,
    validation: (Rule) =>
      Rule.custom((value) =>
        pathOrUrl(value, kind === 'video' ? VIDEO_FILE : kind === 'image' ? IMAGE_FILE : AUDIO_FILE),
      ),
  })

export const channelField = (name = 'channel', title = 'Channel') =>
  defineField({
    name,
    title,
    type: 'string',
    options: {list: CHANNELS, layout: 'radio', direction: 'horizontal'},
    validation: (Rule) => Rule.required(),
  })

/** Two short lines shown one under the other (hero headlines, closing lines). */
export const twoLines = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [{type: 'string'}],
    description,
    validation: (Rule) => Rule.length(2).error('Two lines'),
  })

export const hiddenField = (description = 'Keeps this section off the page without losing its content.') =>
  defineField({name: 'hidden', title: 'Hide on the site', type: 'boolean', initialValue: false, description})

/** Title plus the line under it, the start of most sections. */
export const headingFields = (subtitle = true) => [
  defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
  ...(subtitle ? [defineField({name: 'subtitle', title: 'Line under the title', type: 'text', rows: 2})] : []),
]
