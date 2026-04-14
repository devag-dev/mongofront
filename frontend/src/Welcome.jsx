import { useState } from 'react'

const API = 'http://localhost:5000/api/users'

export default function RegisterForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [status, setStatus] = useState(null)
  const [message, setMessage] = useState('')
  const [focusedField, setFocusedField] = useState(null)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (status) setStatus(null)
  }

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) {
      setStatus('error')
      setMessage('Please fill in all fields.')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setStatus('success')
      setMessage(`Welcome, ${data.name}! Your account has been created.`)
      setForm({ name: '', email: '', password: '' })
    } catch (err) {
      setStatus('error')
      setMessage(err.message)
    }
  }

  const inputStyle = (field) => ({
    width: '100%',
    background: '#111115',
    border: `1px solid ${focusedField === field ? '#7c6fff' : '#2a2a32'}`,
    borderRadius: 10,
    padding: '13px 16px',
    fontSize: 15,
    color: '#f0eee8',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'system-ui, sans-serif',
  })

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#0f0f11', fontFamily:'Georgia, serif' }}>
      <div style={{ width:'100%', maxWidth:440, background:'#18181c', border:'1px solid #2a2a32', borderRadius:20, padding:'48px 40px 40px', boxShadow:'0 32px 80px rgba(0,0,0,0.5)' }}>
        <div style={{ fontSize:11, letterSpacing:'0.18em', textTransform:'uppercase', color:'#7c6fff', marginBottom:10, fontFamily:'Courier New, monospace' }}>Create account</div>
        <h1 style={{ fontSize:28, fontWeight:400, color:'#f0eee8', margin:'0 0 6px' }}>Join us today</h1>
        <p style={{ fontSize:14, color:'#6b6970', marginBottom:36, fontFamily:'system-ui' }}>Fill in your details to get started.</p>

        {['name','email','password'].map(field => (
          <div key={field} style={{ marginBottom:20 }}>
            <label style={{ display:'block', fontSize:12, letterSpacing:'0.08em', textTransform:'uppercase', color:'#8a8792', marginBottom:8, fontFamily:'Courier New, monospace' }}>
              {field === 'name' ? 'Full name' : field === 'email' ? 'Email address' : 'Password'}
            </label>
            <input
              style={inputStyle(field)}
              name={field}
              type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
              placeholder={field === 'name' ? 'Jane Doe' : field === 'email' ? 'jane@example.com' : 'Choose a strong password'}
              value={form[field]}
              onChange={handleChange}
              onFocus={() => setFocusedField(field)}
              onBlur={() => setFocusedField(null)}
            />
          </div>
        ))}

        <button
          onClick={handleSubmit}
          disabled={status === 'loading'}
          style={{ width:'100%', background: status === 'loading' ? '#5a4fd6' : '#7c6fff', color:'#fff', border:'none', borderRadius:10, padding:'15px', fontSize:15, cursor:'pointer', fontFamily:'system-ui' }}
        >
          {status === 'loading' ? 'Creating account...' : 'Create account →'}
        </button>

        {status === 'success' && <div style={{ marginTop:20, padding:'14px 18px', background:'#0d2e1c', border:'1px solid #1a5c35', borderRadius:10, color:'#4ade80', fontSize:14 }}>✓ {message}</div>}
        {status === 'error'   && <div style={{ marginTop:20, padding:'14px 18px', background:'#2e0d0d', border:'1px solid #5c1a1a', borderRadius:10, color:'#f87171', fontSize:14 }}>✕ {message}</div>}

        <div style={{ height:1, background:'#2a2a32', margin:'32px 0' }} />
        <div style={{ fontSize:12, color:'#4a4850', textAlign:'center', lineHeight:1.6, fontFamily:'system-ui' }}>
          By registering, you agree to our Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  )
}