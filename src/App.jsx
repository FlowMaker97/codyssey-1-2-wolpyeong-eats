import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import ProfilePage from './pages/ProfilePage'
import RestaurantCreatePage from './pages/RestaurantCreatePage'
import RestaurantDetailPage from './pages/RestaurantDetailPage'
import RestaurantEditPage from './pages/RestaurantEditPage'
import RestaurantListPage from './pages/RestaurantListPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/restaurants" element={<RestaurantListPage />} />
        <Route
          path="/restaurants/new"
          element={
            <ProtectedRoute>
              <RestaurantCreatePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/restaurants/:id/edit"
          element={
            <ProtectedRoute>
              <RestaurantEditPage />
            </ProtectedRoute>
          }
        />
        <Route path="/restaurants/:id" element={<RestaurantDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
