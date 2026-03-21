'use client'

import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { TextField, Select, MenuItem } from '@mui/material'
import DateReserve from '../../components/DateReserve'
import { addBooking } from '../../redux/features/bookSlice'
import { AppDispatch } from '../../redux/store'
import dayjs, { Dayjs } from 'dayjs'

export default function BookingPage() {
  const dispatch = useDispatch<AppDispatch>()
  const [name, setName] = useState('')
  const [tel, setTel] = useState('')
  const [venue, setVenue] = useState('')
  const [bookDate, setBookDate] = useState<Dayjs | null>(null)

  const handleSubmit = () => {
    if (!name || !tel || !venue || !bookDate) return
    dispatch(addBooking({
      nameLastname: name,
      tel,
      venue,
      bookDate: bookDate.format('YYYY/MM/DD')
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-3">Venue Booking</h1>
          <p className="text-lg text-gray-600">Reserve your perfect venue in just a few steps</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 space-y-8">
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
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
            >
              <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
              <MenuItem value="Spark">Spark Space</MenuItem>
              <MenuItem value="GrandTable">The Grand Table</MenuItem>
            </Select>
            <div className="pt-2">
              <DateReserve onDateChange={(date: Dayjs | null) => setBookDate(date)} />
            </div>
          </div>

          <button
            name="Book Venue"
            onClick={handleSubmit}
            className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            Book Venue
          </button>
        </div>
      </div>
    </div>
  )
}
