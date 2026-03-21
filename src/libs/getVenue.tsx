export interface VenueSingleJson {
  success: boolean
  data: {
    _id: string
    name: string
    address: string
    district: string
    province: string
    postalcode: string
    tel: string
    picture: string
    dailyrate: number
    __v: number
    id: string
  }
}

export default async function getVenue(id: string): Promise<VenueSingleJson> {
  const response = await fetch(
    `https://a08-venue-explorer-backend-3.vercel.app/api/v1/venues/${id}`,
    { cache: 'no-store' }
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch venue ${id}: ${response.status} ${response.statusText}`)
  }

  const data: VenueSingleJson = await response.json()
  return data
}
