import { useState, useEffect } from 'react'
import { listDiary, deleteDiary } from '../services/api'
import { DiaryEntry, ListResponse } from '../types'
import TagSelector from '../components/TagSelector'
import { formatDate } from '../utils/format'

export default function DiaryList() {
  const [entries, setEntries] = useState<DiaryEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTag, setSelectedTag] = useState<number | null>(null)
  const [date, setDate] = useState(() => {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() + 1 }
  })
  const [pagination, setPagination] = useState({
    total: 0,
    limit: 31,
    offset: 0,
    has_more: false,
  })

  async function fetchDiary() {
    setLoading(true)
    try {
      const params: Record<string, any> = {
        year: date.year,
        month: date.month,
      }
      if (selectedTag) params.tag_id = selectedTag
      const response = await listDiary(params)
      const data: ListResponse<DiaryEntry> = response.data
      setEntries(data.items)
      setPagination({
        total: data.total,
        limit: data.limit,
        offset: data.offset,
        has_more: data.has_more,
      })
    } catch (error) {
      console.error('Failed to fetch diary', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDiary()
  }, [date, selectedTag])

  async function handleDelete(id: number) {
    if (!confirm('Are you sure you want to delete this diary entry?')) return
    try {
      await deleteDiary(id)
      fetchDiary()
    } catch (error) {
      console.error('Failed to delete diary entry', error)
      alert('Failed to delete diary entry')
    }
  }

  function prevMonth() {
    let { year, month } = date
    month -= 1
    if (month < 1) {
      month = 12
      year -= 1
    }
    setDate({ year, month })
  }

  function nextMonth() {
    let { year, month } = date
    month += 1
    if (month > 12) {
      month = 1
      year += 1
    }
    setDate({ year, month })
  }

  const monthName = new Date(date.year, date.month - 1).toLocaleString('default', { month: 'long' })

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Diary {monthName} {date.year}
        </h1>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 px-3 py-2 rounded"
          >
            ← Previous
          </button>
          <button
            onClick={nextMonth}
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 px-3 py-2 rounded"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="mb-6">
        <TagSelector selected={selectedTag} onChange={setSelectedTag} />
      </div>

      {loading ? (
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      ) : entries.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No diary entries for this month.</p>
          <p className="mt-2">
            <button
              onClick={() => {
                // TODO: Navigate to new diary entry
                alert('Add new diary entry coming soon')
              }}
              className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              New Entry
            </button>
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded divide-y divide-gray-200 dark:divide-gray-700">
          {entries.map((entry) => (
            <div key={entry.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    {formatDate(entry.created_at)}
                    {entry.mood && (
                      <span className="ml-2">• Mood: {entry.mood}</span>
                    )}
                    {entry.weather && (
                      <span className="ml-2">• {entry.weather}</span>
                    )}
                  </div>
                  <p className="text-gray-900 dark:text-white whitespace-pre-line">
                    {entry.content.length > 300
                      ? `${entry.content.slice(0, 300)}...`
                      : entry.content}
                  </p>
                  {entry.tags.length > 0 && (
                    <p className="mt-2">
                      {entry.tags.map((t) => (
                        <span
                          key={t.id}
                          className="inline-block px-2 py-1 text-xs rounded-full mr-1"
                          style={{ backgroundColor: t.color, color: '#fff' }}
                        >
                          {t.name}
                        </span>
                      )}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="text-red-500 hover:text-red-700 ml-4"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
