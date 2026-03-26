import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { Note } from '../types'

interface NoteEditorProps {
  content: string
  onChange: (content: string) => void
  placeholder?: string
}

export default function NoteEditor({ content, onChange, placeholder = 'Start writing your note here...' }: NoteEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
  })

  if (!editor) {
    return null
  }

  return (
    <div className="border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 overflow-hidden">
      <div className="border-b border-gray-200 dark:border-gray-600 px-4 py-2 flex gap-2 flex-wrap">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().toggleBold()}
          className={`px-2 py-1 rounded text-sm ${
            editor.isActive('bold')
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
          }`}
        >
          <strong>B</strong>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().toggleItalic()}
          className={`px-2 py-1 rounded text-sm ${
            editor.isActive('italic')
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
          }`}
        >
          <em>I</em>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          disabled={!editor.can().toggleBulletList()}
          className={`px-2 py-1 rounded text-sm ${
            editor.isActive('bulletList')
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
          }`}
        >
          • List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          disabled={!editor.can().toggleOrderedList()}
          className={`px-2 py-1 rounded text-sm ${
            editor.isActive('orderedList')
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
          }`}
        >
          1. List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          disabled={!editor.can().toggleHeading({ level: 1 })}
          className={`px-2 py-1 rounded text-sm ${
            editor.isActive('heading', { level: 1 })
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
          }`}
        >
          H1
        </button>
      </div>
      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}
