import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/use-auth'
import { useState, useEffect } from 'react'
import { listTags } from '../services/api'
import { Tag } from '../types'

export default function Sidebar() {
  const { logout } = useAuth()
  const [tags, setTags] = useState<Tag[]>([])

  useEffect(() => {
    async function fetchTags() {
      try {
        const response = await listTags()
        setTags(response.data)
      } catch (error) {
        console.error('Failed to fetch tags', error)
      }
    }
    fetchTags()
  }, [])

  const navItems = [
    { to: '/notes', label: '📝 Notes' },
    { to: '/diary', label: '📔 Diary' },
    { to: '/collections', label: '📚 Collections' },
    { to: '/tags', label: '🏷️ Tags' },
    { to: '/settings', label: '⚙️ Settings' },
  ]

  return (
    <aside className="w-64 bg-gray-100 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Personal Knowledge
        </h1>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {tags.length > 0 && (
          <>
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                Tags
              </h3>
              <div className="flex flex-wrap gap-1">
                {tags.slice(0, 10).map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-block px-2 py-1 text-xs rounded"
                    style={{ backgroundColor: tag.color, color: '#fff' }}
                  >
                    {tag.name}
                  </span>
                ))}
                {tags.length > 10 && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    +{tags.length - 10} more
                  </span>
                )}
              </div>
            </div>
          </>
        )}
      </nav>
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={logout}
          className="w-full text-left px-3 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  )
}
