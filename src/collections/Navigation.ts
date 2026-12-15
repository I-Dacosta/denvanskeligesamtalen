import type { CollectionConfig } from 'payload'
import { chapterTitleEditor } from '../lib/editor'

export const Navigation: CollectionConfig = {
  slug: 'navigation',
  admin: {
    useAsTitle: 'title',
    description: 'Manage the homepage project section and artist information.',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterRead: [
      async ({ doc, req }) => {
        if (doc.about?.homepageHeading != null && doc.about?.homepageHeadingRich != null) return doc

        // Existing sites stored the project heading in the Homepage collection.
        // Show that value in this editor until a dedicated value is saved here.
        const homepage = await req.payload.find({ collection: 'homepage', limit: 1, depth: 0, req })
        const hero = homepage.docs[0]?.hero
        doc.about = {
          ...doc.about,
          homepageHeading: doc.about?.homepageHeading ?? hero?.description,
          homepageHeadingRich: doc.about?.homepageHeadingRich ?? hero?.descriptionRich,
        }
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Navigation Content',
      admin: {
        hidden: true,
      },
    },
    {
      name: 'about',
      type: 'group',
      label: 'Om Prosjektet Section',
      fields: [
        {
          name: 'sectionLabel',
          type: 'text',
          label: 'Section Label',
          defaultValue: 'Om Prosjektet',
        },
        {
          name: 'heading',
          type: 'text',
          label: 'Legacy menu heading',
          defaultValue: 'Den vanskelige samtalen',
          admin: { description: 'Used by the menu on additional pages. The homepage heading is edited below.' },
        },
        {
          name: 'homepageHeading',
          type: 'textarea',
          label: 'Homepage project heading (plain)',
          admin: { description: 'Shown above the project description on the homepage. Used when the formatted heading is empty.' },
        },
        {
          name: 'homepageHeadingRich',
          type: 'richText',
          label: 'Homepage project heading (formatted)',
          editor: chapterTitleEditor,
          admin: { description: 'Optional. Takes priority over the plain heading and lets you style selected text.' },
        },
        {
          name: 'subtitle',
          type: 'text',
          label: 'Subtitle',
          defaultValue: 'Podkast – work in progress',
        },
        {
          name: 'description',
          type: 'richText',
          label: 'Description',
          required: true,
        },
        {
          name: 'partnersHeading',
          type: 'text',
          label: 'Partners Heading',
          defaultValue: 'Samarbeidspartnere',
        },
        {
          name: 'partnersText',
          type: 'textarea',
          label: 'Partners Text',
          defaultValue:
            'Astrid Folkedal Kraidy (Nansen Fredssenter), Stephan Lyngved (Flink Pike Podcast Production), performance kunstnere Hanna Filomen Mjåvatn og Mariko Miyata.',
        },
      ],
    },
    {
      name: 'artists',
      type: 'array',
      label: 'Artists',
      minRows: 2,
      maxRows: 10,
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Name',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role',
          required: true,
        },
        {
          name: 'bio',
          type: 'richText',
          label: 'Biography',
          required: true,
        },
        {
          name: 'website',
          type: 'text',
          label: 'Website URL',
        },
      ],
      defaultValue: [
        {
          name: 'Unni Gjertsen',
          role: 'Billedkunstner, filmskaper og forfatter',
          website: 'https://unnigjertsen.com',
        },
        {
          name: 'Runa Carlsen',
          role: 'Billedkunstner',
          website: 'https://www.runacarlsen.no/',
        },
      ],
    },
  ],
}
