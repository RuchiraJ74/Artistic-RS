'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabase/client'
import { formatDate } from '@/lib/utils'
import toast from 'react-hot-toast'
import { FiMail, FiCheck } from 'react-icons/fi'

export default function AdminMessagesPage() {
  const router = useRouter()
  const supabase = createSupabaseClient()
  const [messages, setMessages] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    checkAdmin()
    loadMessages()
  }, [])

  const checkAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/auth/login')
      return
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      router.push('/')
      return
    }

    setIsAdmin(true)
  }

  const loadMessages = async () => {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to load messages')
      return
    }

    setMessages(data || [])
    setIsLoading(false)
  }

  const markAsRead = async (id: string) => {
    const { error } = await supabase
      .from('contact_messages')
      .update({ is_read: true })
      .eq('id', id)

    if (error) {
      toast.error('Failed to update message')
      return
    }

    toast.success('Marked as read')
    loadMessages()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return null
  }

  const unreadCount = messages.filter((m) => !m.is_read).length

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Contact Messages</h1>
            {unreadCount > 0 && (
              <p className="text-gray-600 mt-2">
                {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <FiMail className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No messages yet.</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`bg-white rounded-lg shadow-md p-6 ${
                  !message.is_read ? 'border-l-4 border-primary-600' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {message.name}
                    </h3>
                    <p className="text-gray-600">{message.email}</p>
                    {message.phone && (
                      <p className="text-gray-600">Phone: {message.phone}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      {formatDate(message.created_at)}
                    </p>
                    {!message.is_read && (
                      <span className="inline-block mt-2 bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                </div>

                {message.subject && (
                  <p className="font-semibold text-gray-900 mb-2">
                    Subject: {message.subject}
                  </p>
                )}

                <p className="text-gray-700 mb-4 whitespace-pre-wrap">
                  {message.message}
                </p>

                {!message.is_read && (
                  <button
                    onClick={() => markAsRead(message.id)}
                    className="flex items-center text-primary-600 hover:text-primary-700 font-semibold"
                  >
                    <FiCheck className="mr-2" />
                    Mark as Read
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

