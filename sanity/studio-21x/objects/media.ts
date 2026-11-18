import {ImageIcon, PlayIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {pathField} from '../fields'

/**
 * Videos stay files on the site (/public/videos): they are large, and the site serves an HEVC copy for Safari next
 * to each MP4. Editors change the file path; a new video is added to the site's files first.
 */

/** The background loop of a hero: desktop and phone cuts, their HEVC copies and the posters shown while loading. */
export const heroVideo = defineType({
  name: 'heroVideo',
  title: 'Hero video',
  type: 'object',
  icon: PlayIcon,
  options: {collapsible: true, collapsed: true},
  fields: [
    pathField('desktop', 'Desktop video (MP4)', 'video', 'For example /videos/21x-hero-desktop.mp4'),
    pathField('mobile', 'Phone video (MP4)', 'video'),
    pathField('desktopHevc', 'Desktop video, HEVC copy', 'video', 'Played by Safari; same cut as the desktop MP4.'),
    pathField('mobileHevc', 'Phone video, HEVC copy', 'video'),
    pathField('posterDesktop', 'Desktop poster', 'image', 'The first frame, shown until the video plays.'),
    pathField('posterMobile', 'Phone poster', 'image'),
  ],
  preview: {
    select: {title: 'desktop'},
    prepare: ({title}) => ({title: title || 'Hero video'}),
  },
})

/** One video with its poster: the 9:16 examples under the conversation cards, the full 21X film. */
export const videoWithPoster = defineType({
  name: 'videoWithPoster',
  title: 'Video',
  type: 'object',
  icon: PlayIcon,
  fields: [
    pathField('src', 'Video (MP4)', 'video', 'For example /videos/21x-rcs-example-sports.mp4'),
    pathField('poster', 'Poster', 'image', 'Shown until the video plays.'),
  ],
  preview: {
    select: {title: 'src'},
    prepare: ({title}) => ({title: title || 'Video'}),
  },
})

/** A customer or CRM logo. Uploading an image replaces the file path. */
export const logoItem = defineType({
  name: 'logoItem',
  title: 'Logo',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({name: 'name', title: 'Company', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'image', title: 'Logo image', type: 'image'}),
    pathField('path', 'Or a file on the site', 'image', 'Used when no image is uploaded.'),
    defineField({
      name: 'width',
      title: 'Width (px)',
      type: 'number',
      description: 'Size in the desktop row; tablets keep it and phones scale it down.',
    }),
    defineField({name: 'height', title: 'Height (px)', type: 'number'}),
  ],
  preview: {select: {title: 'name', media: 'image'}},
})
