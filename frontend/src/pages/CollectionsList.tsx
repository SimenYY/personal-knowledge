import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { listCollections, deleteCollection } from '../services/api'
import { Collection, ListResponse } from '../types'
import SearchBar from '../components/SearchBar'
import TagSelector from '../components/TagSelector'
import { truncateText } from '../utils/format'

export default function CollectionsList() {
  const [collections, setCollections] = useState<Collection[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState<number | null>(null)
  const [pagination, setPagination] = useState({
    total: 0,
    limit: 20,
    offset: 0,
    has_more: false,
  })

  async function fetchCollections() {
    setLoading(true)
    try {
      const params: Record<string, any> = {}
      if (search) params.search = search
      if (selectedTag) params.tag_id = selectedTag
      const response = await listCollections(params)
      const data: ListResponse<Collection> = response.data
      setCollections(data.items)
      setPagination({
        total: data.total,
        limit: data.limit,
        offset: data.offset,
        has_more: data.has_more,
      })
    } catch (error) {
      console.error('Failed to fetch collections', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCollections()
  }, [search, selectedTag])

  async function handleDelete(id: number) {
    if (!confirm('Are you sure you want to delete this collection?')) return
    try {
      await deleteCollection(id)
      fetchCollections()
    } catch (error) {
      console.error('Failed to delete collection', error)
      alert('Failed to delete collection')
    }
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Collections</h1>
        <Link
          to="/collections/new"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Collection
        </Link>
      </div>

      <div className="mb-6">
        <SearchBar onSearch={setSearch} placeholder="Search collections..." />
      </div>

      <div className="mb-6">
        <TagSelector selected={selectedTag} onChange={setSelectedTag} />
      </div>

      {loading ? (
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      ) : collections.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No collections yet. Add your first excerpt!</p>
          <Link
            to="/collections/new"
            className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Collection
          </Link>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded divide-y divide-gray-200 dark:divide-gray-700">
          {collections.map((collection) => (
            <div key={collection.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <blockquote className="text-gray-700 dark:text-gray-300 mb-2">
                    {truncateText(collection.original_text, 200)}
                  </blockquote>
                  {collection.source_url && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      🔗 <a href={collection.source_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                        {collection.source_author
                          ? `${collection.source_author} - ${collection.source_url}`
                          : collection.source_url}
                      </a>
                    </p>
                  )}
                  {collection.personal_note && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span className="font-medium">My note:</span> {truncateText(collection.personal_note, 100)}
                    </p>
                  )}
                  {collection.tags.length > 0 && (
                    <p className="mt-2">
                      {collection.tags.map((t) => (
                        <span
                          key={t.id}
                          className="inline-block px-2 py-1 text-xs rounded-full mr-1"
                          style={{ backgroundColor: t.color, color: '#fff' }}
                        >
                          {t.name}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(collection.id)}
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
