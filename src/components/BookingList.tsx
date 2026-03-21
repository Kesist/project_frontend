'use client'

import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../redux/store'
import { removeBooking } from '../redux/features/bookSlice'

export default function BookingList() {
  const bookItems = useSelector((state: RootState) => state.bookSlice.bookItems)
  const dispatch = useDispatch<AppDispatch>()

  if (!bookItems || bookItems.length === 0) {
    return <p className="text-center text-gray-500 mt-8">No Venue Booking</p>
  }

  return (
    <div className="space-y-4 mt-8 max-w-2xl mx-auto px-4">
      {bookItems.map((item, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
          <div className="space-y-1">
            <p className="font-semibold text-gray-800">{item.nameLastname}</p>
            <p className="text-sm text-gray-500">{item.tel}</p>
            <p className="text-sm text-blue-600 font-medium">{item.venue}</p>
            <p className="text-sm text-gray-500">{item.bookDate}</p>
          </div>
          <button
            onClick={() => dispatch(removeBooking(item))}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
          >
            Cancel
          </button>
        </div>
      ))}
    </div>
  )
}
