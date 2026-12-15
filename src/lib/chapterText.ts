import {
  $createLineBreakNode,
  $createParagraphNode,
  $createTextNode,
  $getRoot,
} from '@payloadcms/richtext-lexical/lexical'
import { createHeadlessEditor } from '@payloadcms/richtext-lexical/lexical/headless'

// The original textarea used blank lines between paragraphs and single
// returns within them. Keep those breaks when opening old chapters in Lexical.
export function chapterTextFromPlaintext(text: string) {
  const editor = createHeadlessEditor()
  editor.update(() => {
    const root = $getRoot()
    for (const block of text.replace(/\r\n?/g, '\n').split(/\n[ \t]*\n/)) {
      const paragraph = $createParagraphNode()
      block.split('\n').forEach((line, index) => {
        if (index) paragraph.append($createLineBreakNode())
        if (line) paragraph.append($createTextNode(line))
      })
      root.append(paragraph)
    }
  }, { discrete: true })
  return editor.getEditorState().toJSON()
}
