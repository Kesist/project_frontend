'use client'

import { useState, useEffect } from 'react'
import { BackendBookingItem } from '../../interface'
import getBookings from '../libs/getBookings'
import deleteBooking from '../libs/deleteBooking'

interface BookingListProps {
  token: string
}

export default function BookingList({ token }: BookingListProps) {
  const [bookings, setBookings] = useState<BackendBookingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<Record<string, string>>({})

  useEffect(() => {
    getBookings(token)
      .then((data) => setBookings(data))
      .catch(() => setError('Failed to load bookings.'))
      .finally(() => setLoading(false))
  }, [token])

  async function handleCancel(booking: BackendBookingItem) {
    try {
      await deleteBooking(booking._id, token)
      setBookings((prev) => prev.filter((b) => b._id !== booking._id))
    } catch (err: any) {
      const status = err?.message?.match(/(\d{3})/)?.[1]
      if (status === '401') {
        setNotifications((prev) => ({
          ...prev,
          [booking._id]: 'Not authorised to cancel this booking.',
        }))
      } else if (status === '404') {
        setBookings((prev) => prev.filter((b) => b._id !== booking._id))
        setNotifications((prev) => ({
          ...prev,
          ['toast']: 'Booking already removed.',
        }))
        setTimeout(() => setNotifications((prev) => { const n = { ...prev }; delete n['toast']; return n }), 3000)
      } else {
        setNotifications((prev) => ({
          ...prev,
          [booking._id]: 'Failed to cancel booking.',
        }))
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-16">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    )
  }

  if (error) {
    return <p className="text-center text-red-500 mt-8">{error}</p>
  }

  return (
    <div className="space-y-4 mt-8 max-w-2xl mx-auto px-4">
      {notifications['toast'] && (
        <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg text-sm text-center">
          {notifications['toast']}
        </div>
      )}
      {bookings.length === 0 ? (
        <p className="text-center text-gray-500 mt-8">No bookings found</p>
      ) : (
        bookings.map((booking) => (
          <div key={booking._id} className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
            <div className="space-y-1">
              <p className="font-semibold text-gray-800">{booking.campground.name}</p>
              <p className="text-sm text-blue-600 font-medium">{booking.bookDate}</p>
              <p className="text-xs text-gray-400">ID: {booking._id}</p>
              {notifications[booking._id] && (
                <p className="text-xs text-red-500">{notifications[booking._id]}</p>
              )}
            </div>
            <button
              onClick={() => handleCancel(booking)}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        ))
      )}
    </div>
  )
}
