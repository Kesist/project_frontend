import Link from 'next/link'
import Card from './Card'
import { VenueJson } from '../../interface'

export default async function VenueCatalog({ venuesJson }: { venuesJson: Promise<VenueJson> | VenueJson }) {
  const resolvedData: VenueJson = await Promise.resolve(venuesJson)

  return (
    <div className="flex flex-wrap justify-center gap-8 md:gap-10">
      {resolvedData.data.map((venue) => (
        <Link key={venue.id} href={`/venue/${venue.id}`}>
          <Card
            venueName={venue.name}
            imgSrc={venue.picture}
          />
        </Link>
      ))}
    </div>
  )
}
