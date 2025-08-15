'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [status, setStatus] = useState('Testing Supabase connection...')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function testConnection() {
      try {
        // Test basic connection
        const { data, error } = await supabase.from('profiles').select('*').limit(1)
        if (error) {
          // If profiles table doesn't exist yet, that's okay for now
          if (error.message.includes('relation "profiles" does not exist')) {
            setStatus('✅ Supabase connection successful! (Profiles table not created yet)')
          } else {
            throw error
          }
        } else {
          setStatus('✅ Supabase connection successful!')
        }
      } catch (error: any) {
        setStatus('❌ Supabase connection failed: ' + error.message)
      } finally {
        setLoading(false)
      }
    }
    
    testConnection()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🚗 Pronto App
        </h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h2 className="font-semibold text-blue-800 mb-2">Supabase Status</h2>
            <p className="text-blue-700">{status}</p>
          </div>
          
          {loading && (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            </div>
          )}
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Next Steps:</h3>
            <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
              <li>Create your Supabase project</li>
              <li>Add credentials to .env.local</li>
              <li>Create database tables</li>
              <li>Integrate Camden parking data</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
