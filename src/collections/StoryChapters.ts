import type { CollectionConfig, FieldHook } from 'payload'
import { colorField } from '../fields/color'
import { chapterTextFromPlaintext } from '../lib/chapterText'
import { chapterEditor, chapterTitleEditor } from '../lib/editor'

const normalizeChapterText: FieldHook = ({ value }) =>
  typeof value === 'string' ? chapterTextFromPlaintext(value) : value

export const StoryChapters: CollectionConfig = {
  slug: 'story-chapters',
  admin: {
    useAsTitle: 'subtitle',
    description: 'Manage chapter pages and their navigation order.',
    defaultColumns: ['subtitle', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'order',
      type: 'number',
      label: 'Order',
      required: true,
      admin: {
        description: 'Order in which chapters appear (1, 2, 3...)',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Navigation label',
      admin: {
        description: 'Used in the chapter menu and page URL.',
      },
    },
    {
      name: 'titleLine1',
      type: 'text',
      label: 'Title Line 1',
      required: true,
    },
    {
      name: 'titleLine2',
      type: 'text',
      label: 'Title Line 2',
    },
    {
      name: 'formattedTitle',
      type: 'richText',
      label: 'Formatted title (optional)',
      editor: chapterTitleEditor,
      admin: {
        description: 'Overrides the title lines on the page. Select text to change its size, font or color. Leave empty to use the title lines.',
      },
    },
    {
      name: 'text',
      type: 'richText',
      label: 'Chapter text',
      editor: chapterEditor,
      required: true,
      admin: {
        description: 'Select text to style it. Drop an image into the text or add one from the + menu. Hover over an image and drag the six-dot handle to move it. Use the image edit button to set its size, alignment and caption.',
      },
      hooks: {
        afterRead: [normalizeChapterText],
        beforeValidate: [normalizeChapterText],
      },
    },
    colorField('textColor', 'Text color', {
      admin: { description: 'Chapter text color (default: dark).' },
    }),
    {
      name: 'showPlayButton',
      type: 'checkbox',
      label: 'Show podcast play button',
      defaultValue: false,
      admin: {
        description:
          'Show a "Hør på podkasten" play button on this chapter (e.g. the Åtte Episoder chapter).',
      },
    },
    {
      name: 'podcastUrl',
      type: 'text',
      label: 'Podcast / audio URL (optional)',
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.showPlayButton),
        description:
          'If set, the play button plays this audio. Leave empty for a visual-only button.',
      },
    },
    {
      name: 'weight',
      type: 'number',
      label: 'Scroll Weight',
      required: true,
      defaultValue: 1,
      admin: {
        description:
          'Controls scroll duration relative to other chapters (higher = longer scroll)',
      },
    },
  ],
}
