import { VenueJson } from '../../interface'

export default async function getVenues(): Promise<VenueJson> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/campgrounds`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch venues: ${response.status} ${response.statusText}`)
  }

  const data: VenueJson = await response.json()
  return data
}
