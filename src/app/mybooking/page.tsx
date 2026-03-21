import BookingList from '../../components/BookingList'

export default function MyBookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">My Bookings</h1>
      <BookingList />
    </div>
  )
}
