import { BackendBookingItem } from '../../interface'

export default async function getBookings(token: string): Promise<BackendBookingItem[]> {
  if (!process.env.NEXT_PUBLIC_API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL environment variable is not set')
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/bookings`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch bookings: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return data.data as BackendBookingItem[]
}
