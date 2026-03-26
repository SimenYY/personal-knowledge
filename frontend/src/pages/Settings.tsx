import { useAuth } from '../hooks/use-auth'
import { exportAll } from '../services/api'

export default function Settings() {
  const { logout } = useAuth()

  async function handleExport() {
    try {
      const response = await exportAll()
      const data = response.data
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `personal-knowledge-backup-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Failed to export', error)
      alert('Failed to export data')
    }
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h1>

      <div className="bg-white dark:bg-gray-800 shadow-md rounded px-8 pt-6 pb-8 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Data Management
        </h2>
        <div className="mb-4">
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Export all your data as JSON for backup or migration.
          </p>
          <button
            onClick={handleExport}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Export All Data (JSON)
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-md rounded px-8 pt-6 pb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Account
        </h2>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
