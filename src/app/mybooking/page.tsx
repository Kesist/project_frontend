import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '../api/auth/[...nextauth]/authOptions'
import BookingList from '../../components/BookingList'

export default async function MyBookingPage() {
  const session = await getServerSession(authOptions)

  if (!session || !session.user?.token) {
    redirect('/api/auth/signin')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">My Bookings</h1>
      <BookingList token={session.user.token} />
    </div>
  )
}
