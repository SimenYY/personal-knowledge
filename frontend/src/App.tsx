import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './hooks/use-auth'
import Login from './pages/Login'
import NotesList from './pages/NotesList'
import DiaryList from './pages/DiaryList'
import CollectionsList from './pages/CollectionsList'
import TagManagement from './pages/TagManagement'
import Settings from './pages/Settings'
import Sidebar from './components/Sidebar'
import { useAuth } from './hooks/use-auth'

function AuthenticatedApp() {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/notes" replace />} />
          <Route path="/notes" element={<NotesList />} />
          <Route path="/diary" element={<DiaryList />} />
          <Route path="/collections" element={<CollectionsList />} />
          <Route path="/tags" element={<TagManagement />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  )
}

function UnauthenticatedApp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <Login />
    </div>
  )
}

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <BrowserRouter>
      <div className="min-h-screen text-gray-900 dark:text-gray-100">
        {isAuthenticated ? <AuthenticatedApp /> : <UnauthenticatedApp />}
      </div>
    </BrowserRouter>
  )
}

export default App
