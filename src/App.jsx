import { useState } from 'react'
import RegisterForm from './Welcome'
import AdminPage from './Hello'

export default function App() {
  const [page, setPage] = useState('form')
  return (
    <div>
      <nav style={{ display:'flex', gap:16, padding:'12px 24px', borderBottom:'1px solid #eee' }}>
        <button onClick={() => setPage('form')}>Register</button>
        <button onClick={() => setPage('admin')}>Admin</button>
      </nav>
      {page === 'form' ? <RegisterForm /> : <AdminPage />}
    </div>
  )
}