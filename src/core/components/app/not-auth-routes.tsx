import { Navigate, Route, Routes } from 'react-router-dom'

import Login from '../../views/login'
import Forgot from '../../views/forgot'
import Register from '../../views/register'

export default function NotAuthRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot" element={<Forgot />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}