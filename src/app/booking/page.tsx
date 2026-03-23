'use client'

import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useSession, signIn } from 'next-auth/react'
import { TextField, Select, MenuItem, Alert } from '@mui/material'
import DateReserve from '../../components/DateReserve'
import { addBooking } from '../../redux/features/bookSlice'
import { AppDispatch } from '../../redux/store'
import createBooking from '../../libs/createBooking'
import getVenues from '../../libs/getVenues'
import type { VenueItem } from '../../../interface'
import dayjs, { Dayjs } from 'dayjs'

export default function BookingPage() {
  const { data: session, status } = useSession()
  const dispatch = useDispatch<AppDispatch>()

  const [name, setName] = useState('')
  const [tel, setTel] = useState('')
  const [campgroundId, setCampgroundId] = useState('')
  const [bookDate, setBookDate] = useState<Dayjs | null>(null)
  const [venues, setVenues] = useState<VenueItem[]>([])
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  // Redirect unauthenticated users
  useEffect(() => {
    if (status === 'unauthenticated') {
      signIn(undefined, { callbackUrl: '/booking' })
    }
  }, [status])

  // Fetch campground list on mount
  useEffect(() => {
    getVenues()
      .then((json) => setVenues(json.data))
      .catch(() => setError('Failed to load campgrounds'))
  }, [])

  const handleSubmit = async () => {
    setError(null)
    setSuccess(false)

    if (!name || !tel || !campgroundId || !bookDate) return
    if (!session?.user?.token) {
      signIn(undefined, { callbackUrl: '/booking' })
      return
    }

    setLoading(true)
    try {
      const booking = await createBooking(
        campgroundId,
        bookDate.format('YYYY-MM-DD'),
        session.user.token
      )

      const selectedVenue = venues.find((v) => v._id === campgroundId)
      dispatch(addBooking({
        nameLastname: name,
        tel,
        venue: selectedVenue?.name ?? campgroundId,
        bookDate: bookDate.format('YYYY/MM/DD'),
      }))

      setSuccess(true)
      setName('')
      setTel('')
      setCampgroundId('')
      setBookDate(null)
    } catch (err: any) {
      const status = err?.message?.match(/(\d{3})/)?.[1]
      if (status === '400') {
        setError('You have reached the 3-booking limit.')
      } else if (status === '404') {
        setError('Campground not found.')
      } else {
        setError(err?.message ?? 'Failed to create booking.')
      }
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading') return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-3">Venue Booking</h1>
          <p className="text-lg text-gray-600">Reserve your perfect venue in just a few steps</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 space-y-8">
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">Booking created successfully!</Alert>}

          <div className="space-y-6">
            <TextField
              variant="standard"
              name="Name-Lastname"
              label="Name-Lastname"
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              variant="standard"
              name="Contact-Number"
              label="Contact-Number"
              fullWidth
              value={tel}
              onChange={(e) => setTel(e.target.value)}
            />
            <Select
              variant="standard"
              id="venue"
              fullWidth
              displayEmpty
              value={campgroundId}
              onChange={(e) => setCampgroundId(e.target.value)}
            >
              <MenuItem value="" disabled>Select a campground</MenuItem>
              {venues.map((v) => (
                <MenuItem key={v._id} value={v._id}>{v.name}</MenuItem>
              ))}
            </Select>
            <div className="pt-2">
              <DateReserve onDateChange={(date: Dayjs | null) => setBookDate(date)} />
            </div>
          </div>

          <button
            name="Book Venue"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Booking...' : 'Book Venue'}
          </button>
        </div>
      </div>
    </div>
  )
}
