import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (R) => R.required() }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (R) => R.required(),
    }),
    defineField({ name: 'year', title: 'Year', type: 'number' }),
    defineField({ name: 'sector', title: 'Sector / Industry', type: 'string' }),
    defineField({ name: 'scopeOfWork', title: 'Scope of Work', type: 'string' }),
    defineField({ name: 'timeline', title: 'Timeline', type: 'string' }),
    defineField({ name: 'featured', title: 'Featured on Homepage', type: 'boolean', initialValue: false }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image (Grid Thumbnail)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'excerpt', title: 'Short Description', type: 'text', rows: 3 }),
    defineField({
      name: 'content',
      title: 'Project Content',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
          ],
        },
        {
          type: 'object',
          name: 'textBlock',
          title: 'Text Block with Label',
          fields: [
            { name: 'label', type: 'string', title: 'Label (left column)' },
            { name: 'heading', type: 'string', title: 'Heading' },
            { name: 'body', type: 'text', rows: 6, title: 'Body Text' },
          ],
          preview: { select: { title: 'heading', subtitle: 'label' } },
        },
        {
          type: 'object',
          name: 'imageBlock',
          title: 'Full-Width Image',
          fields: [
            { name: 'image', type: 'image', options: { hotspot: true } },
            { name: 'caption', type: 'string', title: 'Caption' },
            { name: 'label', type: 'string', title: 'Label' },
          ],
          preview: { select: { title: 'caption', media: 'image' } },
        },
        {
          type: 'object',
          name: 'imageRow',
          title: 'Image Row (2–3 images)',
          fields: [
            { name: 'label', type: 'string', title: 'Row Label' },
            { name: 'images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
          ],
          preview: { select: { title: 'label' } },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'sector', media: 'coverImage' },
  },
})
