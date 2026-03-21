import Image from 'next/image'
import getVenue from '../../../../libs/getVenue'

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ vid: string }>
}) {
  const { vid } = await params
  const venueJson = await getVenue(vid)
  const venue = venueJson.data

  if (!venue) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-500">Venue not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white py-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="relative w-full md:w-1/2 h-72 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={venue.picture}
            alt={venue.name}
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">{venue.name}</h1>
          <p className="text-gray-600">{venue.address}, {venue.district}</p>
          <p className="text-gray-600">{venue.province} {venue.postalcode}</p>
          <p className="text-gray-600">{venue.tel}</p>
          <p className="text-gray-800 font-semibold">฿{venue.dailyrate} / day</p>
        </div>
      </div>
    </div>
  )
}
