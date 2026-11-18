import {LinkIcon, MenuIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {pathField} from '../fields'

/** A menu link; the icon and description show in wide panels such as Industries. */
export const navItem = defineType({
  name: 'navItem',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'href', title: 'Link', type: 'string', description: 'A page ("/pricing") or a full URL.', validation: (Rule) => Rule.required()}),
    pathField('icon', 'Icon', 'image', 'Wide panels only.'),
    defineField({name: 'description', title: 'Description', type: 'string', description: 'Wide panels only.'}),
  ],
  preview: {select: {title: 'label', subtitle: 'href'}},
})

/** A header menu entry: a single link, or a dropdown of links. */
export const navGroup = defineType({
  name: 'navGroup',
  title: 'Menu entry',
  type: 'object',
  icon: MenuIcon,
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'href', title: 'Link', type: 'string', description: 'Leave empty for a dropdown.'}),
    defineField({
      name: 'industries',
      title: 'List the industry pages',
      type: 'boolean',
      initialValue: false,
      description: 'Fills the dropdown with the industry pages, in their order, with icons and menu lines.',
    }),
    defineField({name: 'links', title: 'Dropdown links', type: 'array', of: [{type: 'navItem'}], hidden: ({parent}) => Boolean(parent?.industries)}),
    defineField({
      name: 'panel',
      title: 'Closing line of the panel',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'note', title: 'Line', type: 'text', rows: 2}),
        defineField({name: 'more', title: 'Button', type: 'ctaLink'}),
      ],
    }),
  ],
  preview: {
    select: {title: 'label', href: 'href', industries: 'industries'},
    prepare: ({title, href, industries}) => ({title, subtitle: industries ? 'Industry pages' : href || 'Dropdown'}),
  },
})
