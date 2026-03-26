import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { listNotes, deleteNote } from '../services/api'
import { Note, ListResponse } from '../types'
import SearchBar from '../components/SearchBar'
import TagSelector from '../components/TagSelector'

export default function NotesList() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState<number | null>(null)
  const [pagination, setPagination] = useState({
    total: 0,
    limit: 20,
    offset: 0,
    has_more: false,
  })

  async function fetchNotes() {
    setLoading(true)
    try {
      const params: Record<string, any> = {}
      if (search) params.search = search
      if (selectedTag) params.tag_id = selectedTag
      const response = await listNotes(params)
      const data: ListResponse<Note> = response.data
      setNotes(data.items)
      setPagination({
        total: data.total,
        limit: data.limit,
        offset: data.offset,
        has_more: data.has_more,
      })
    } catch (error) {
      console.error('Failed to fetch notes', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotes()
  }, [search, selectedTag])

  async function handleDelete(id: number) {
    if (!confirm('Are you sure you want to delete this note?')) return
    try {
      await deleteNote(id)
      fetchNotes()
    } catch (error) {
      console.error('Failed to delete note', error)
      alert('Failed to delete note')
    }
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notes</h1>
        <Link
          to="/notes/new"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          + New Note
        </Link>
      </div>

      <div className="mb-6">
        <SearchBar onSearch={setSearch} placeholder="Search notes..." />
      </div>

      <div className="mb-6">
        <TagSelector selected={selectedTag} onChange={setSelectedTag} />
      </div>

      {loading ? (
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      ) : notes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No notes yet. Create your first note!</p>
          <Link
            to="/notes/new"
            className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            New Note
          </Link>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded divide-y divide-gray-200 dark:divide-gray-700">
          {notes.map((note) => (
            <div key={note.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    <Link to={`/notes/${note.id}/edit`} className="hover:text-blue-500">
                      {note.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Updated {new Date(note.updated_at).toLocaleString()}
                    {note.tags.length > 0 && (
                      <span className="ml-2">
                        • {' '}
                        {note.tags.map((t) => (
                          <span
                            key={t.id}
                            className="inline-block px-2 py-1 text-xs rounded-full mr-1"
                            style={{ backgroundColor: t.color, color: '#fff' }}
                          >
                            {t.name}
                          </span>
                        ))}
                      </span>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="text-red-500 hover:text-red-700 ml-4"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {pagination.has_more && (
        <div className="mt-6 text-center">
          <button
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 px-4 py-2 rounded"
            onClick={() => {
              setPagination((p) => ({ ...p, offset: p.offset + p.limit }))
            }}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  )
}
