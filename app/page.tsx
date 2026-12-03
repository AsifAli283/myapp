'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

export default function Page() {
  const [users, setUsers] = useState<any[]>([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchUsers = async () => {
    const { data } = await supabase.from('users').select('*').order('id', { ascending: true })
    if (data) setUsers(data)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const { error } = await supabase.from('users').insert([{ name, email }])
    
    if (error) {
      alert('Error: ' + error.message)
    } else {
      setName('')
      setEmail('')
      fetchUsers()
    }
    setLoading(false)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    const { error } = await supabase.from('users').delete().eq('id', id)
    
    if (error) {
      alert('Error deleting user: ' + error.message)
    } else {
      fetchUsers()
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New User</h2>
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              placeholder="Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded w-full" required 
            />
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 rounded w-full" required 
            />
            <button 
              type="submit" 
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50 whitespace-nowrap"
            >
              {loading ? 'Saving...' : 'Add User'}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Users List</h1>
          <div className="grid gap-4">
            {users.length > 0 ? (
              users.map((user) => (
                <div key={user.id} className="border-b pb-2 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-900">{user.name}</p>
                    <p className="text-gray-600 text-sm">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm">ID: {user.id}</span>
                    <button 
                      onClick={() => handleDelete(user.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No users found.</p>
            )}
          </div>
        </div>

      </div>
    </main>
  )
}