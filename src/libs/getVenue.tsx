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
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/campgrounds/${id}`,
    { cache: 'no-store' }
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch venue ${id}: ${response.status} ${response.statusText}`)
  }

  const data: VenueSingleJson = await response.json()
  return data
}
