import { useState, useEffect } from 'react'
import { listTags } from '../services/api'
import { Tag } from '../types'

interface TagSelectorProps {
  selected: number | null
  onChange: (id: number | null) => void
}

export default function TagSelector({ selected, onChange }: TagSelectorProps) {
  const [tags, setTags] = useState<Tag[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTags() {
      setLoading(true)
      try {
        const response = await listTags()
        setTags(response.data)
      } catch (error) {
        console.error('Failed to fetch tags', error)
      } finally {
        setLoading(false)
      }
    }
    fetchTags()
  }, [])

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        Filter by Tag
      </label>
      <select
        value={selected || ''}
        onChange={(e) => onChange(e.target.value ? parseInt(e.target.value) : null)}
        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">All Tags</option>
        {tags.map((tag) => (
          <option key={tag.id} value={tag.id}>
            {tag.name}
          </option>
        ))}
      </select>
    </div>
  )
}
