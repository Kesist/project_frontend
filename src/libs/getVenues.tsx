import { VenueJson } from '../../interface'

export default async function getVenues(): Promise<VenueJson> {
  const response = await fetch('https://a08-venue-explorer-backend-3.vercel.app/api/v1/venues', {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch venues: ${response.status} ${response.statusText}`)
  }

  const data: VenueJson = await response.json()
  return data
}
