export default async function createBooking(
  campgroundId: string,
  bookDate: string,
  token: string
) {
  if (!process.env.NEXT_PUBLIC_API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL environment variable is not set')
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/campgrounds/${campgroundId}/bookings`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ bookDate }),
    }
  )

  if (!response.ok) {
    throw new Error(`Failed to create booking: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return data.data
}
