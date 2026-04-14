import { useState, useEffect } from 'react'

const API = 'http://localhost:5000/api/users'

export default function AdminPage() {
  const [users, setUsers]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [editing, setEditing]   = useState(null)
  const [editForm, setEditForm] = useState({ name: '', email: '' })
  const [deleting, setDeleting] = useState(null)

  const fetchUsers = async () => {
    setLoading(true)
    const res = await fetch(API)
    const data = await res.json()
    setUsers(data)
    setLoading(false)
  }

  useEffect(() => { fetchUsers() }, [])

  const saveEdit = async () => {
    if (!editForm.name || !editForm.email) return
    await fetch(`${API}/${editing._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm),
    })
    setEditing(null)
    fetchUsers()
  }

  const deleteUser = async (id) => {
    setDeleting(id)
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    setDeleting(null)
    fetchUsers()
  }

  const initials = (name) => name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  const formatDate = (iso) => new Date(iso).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })

  const td = { padding:'16px 20px', fontSize:14, color:'#c8c6c0', verticalAlign:'middle' }
  const th = { padding:'14px 20px', textAlign:'left', fontSize:11, letterSpacing:'0.12em', textTransform:'uppercase', color:'#5a5860', fontWeight:500, borderBottom:'1px solid #2a2a32' }

  return (
    <div style={{ minHeight:'100vh', background:'#0f0f11', padding:'40px 24px', fontFamily:'system-ui, sans-serif', color:'#f0eee8' }}>
      <div style={{ maxWidth:860, margin:'0 auto' }}>

        <div style={{ marginBottom:36, borderBottom:'1px solid #2a2a32', paddingBottom:24 }}>
          <div style={{ fontSize:11, letterSpacing:'0.18em', textTransform:'uppercase', color:'#7c6fff', marginBottom:6, fontFamily:'Courier New, monospace' }}>Admin panel</div>
          <h1 style={{ fontSize:26, fontWeight:400, color:'#f0eee8', margin:'0 0 4px', fontFamily:'Georgia, serif' }}>User management</h1>
          <p style={{ fontSize:14, color:'#5a5860', margin:0 }}>View, edit, and delete registered users.</p>
        </div>

        <div style={{ display:'flex', gap:16, marginBottom:32 }}>
          {[
            { num: users.length, label: 'Total users', color: '#7c6fff' },
            { num: users.filter(u => new Date() - new Date(u.createdAt) < 7*24*60*60*1000).length, label: 'Joined this week', color: '#4ade80' },
            { num: users.length > 0 ? formatDate(users[users.length-1]?.createdAt) : '—', label: 'First registration', color: '#f0eee8' },
          ].map((s, i) => (
            <div key={i} style={{ flex:1, background:'#18181c', border:'1px solid #2a2a32', borderRadius:12, padding:'18px 20px' }}>
              <div style={{ fontSize:28, fontWeight:300, color:s.color, lineHeight:1, fontFamily:'Georgia, serif' }}>{s.num}</div>
              <div style={{ fontSize:12, color:'#5a5860', marginTop:4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ background:'#18181c', border:'1px solid #2a2a32', borderRadius:14, overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead style={{ background:'#111115' }}>
              <tr>
                <th style={th}>User</th>
                <th style={th}>Email</th>
                <th style={th}>Status</th>
                <th style={th}>Joined</th>
                <th style={{ ...th, textAlign:'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ ...td, textAlign:'center', padding:60, color:'#3a3840' }}>Loading...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={5} style={{ ...td, textAlign:'center', padding:60, color:'#3a3840' }}>No users yet.</td></tr>
              ) : users.map(user => (
                <tr key={user._id} style={{ borderBottom:'1px solid #1e1e24' }}
                  onMouseEnter={e => e.currentTarget.style.background='#1c1c22'}
                  onMouseLeave={e => e.currentTarget.style.background='transparent'}
                >
                  <td style={td}>
                    <div style={{ display:'flex', alignItems:'center' }}>
                      <div style={{ width:32, height:32, borderRadius:'50%', background:'#7c6fff22', border:'1px solid #7c6fff44', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:13, color:'#7c6fff', marginRight:10 }}>
                        {initials(user.name)}
                      </div>
                      <span style={{ color:'#f0eee8' }}>{user.name}</span>
                    </div>
                  </td>
                  <td style={td}>{user.email}</td>
                  <td style={td}><span style={{ padding:'3px 10px', background:'#1a2e1a', border:'1px solid #1a5c35', borderRadius:20, fontSize:11, color:'#4ade80' }}>active</span></td>
                  <td style={td}>{formatDate(user.createdAt)}</td>
                  <td style={{ ...td, textAlign:'right' }}>
                    <button onClick={() => { setEditing(user); setEditForm({ name:user.name, email:user.email }) }}
                      style={{ background:'none', border:'1px solid #7c6fff44', borderRadius:8, padding:'6px 12px', fontSize:12, color:'#7c6fff', cursor:'pointer', marginLeft:6 }}>
                      Edit
                    </button>
                    <button onClick={() => deleteUser(user._id)} disabled={deleting === user._id}
                      style={{ background:'none', border:'1px solid #5c1a1a', borderRadius:8, padding:'6px 12px', fontSize:12, color:'#f87171', cursor:'pointer', marginLeft:6, opacity: deleting === user._id ? 0.5 : 1 }}>
                      {deleting === user._id ? '...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.7)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:100 }}
          onClick={e => e.target === e.currentTarget && setEditing(null)}>
          <div style={{ background:'#18181c', border:'1px solid #2a2a32', borderRadius:16, padding:'36px 32px', width:'100%', maxWidth:400 }}>
            <h2 style={{ fontSize:18, fontWeight:400, margin:'0 0 24px', color:'#f0eee8', fontFamily:'Georgia, serif' }}>Edit user</h2>
            {['name','email'].map(field => (
              <div key={field}>
                <label style={{ display:'block', fontSize:11, letterSpacing:'0.08em', textTransform:'uppercase', color:'#5a5860', marginBottom:6, fontFamily:'Courier New, monospace' }}>{field}</label>
                <input value={editForm[field]} onChange={e => setEditForm(p => ({ ...p, [field]: e.target.value }))}
                  style={{ width:'100%', background:'#111115', border:'1px solid #2a2a32', borderRadius:8, padding:'11px 14px', fontSize:14, color:'#f0eee8', outline:'none', boxSizing:'border-box', marginBottom:14, fontFamily:'system-ui' }} />
              </div>
            ))}
            <div style={{ display:'flex', gap:10, marginTop:8 }}>
              <button onClick={() => setEditing(null)} style={{ flex:1, background:'none', color:'#8a8792', border:'1px solid #2a2a32', borderRadius:8, padding:12, fontSize:14, cursor:'pointer' }}>Cancel</button>
              <button onClick={saveEdit} style={{ flex:1, background:'#7c6fff', color:'#fff', border:'none', borderRadius:8, padding:12, fontSize:14, cursor:'pointer' }}>Save changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}