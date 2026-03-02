import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<div>Login Page - Coming Phase 8</div>} />
        <Route path="/register" element={<div>Register Page - Coming Phase 8</div>} />
        <Route path="/dashboard" element={<div>Dashboard - Coming Phase 8</div>} />
        <Route path="/subscription" element={<div>Subscription - Coming Phase 8</div>} />
        <Route path="/admin/packages" element={<div>Admin Packages - Coming Phase 8</div>} />
        <Route path="/admin/users" element={<div>Admin Users - Coming Phase 8</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App