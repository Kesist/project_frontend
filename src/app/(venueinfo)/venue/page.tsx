import VenueCatalog from '../../../components/VenueCatalog'
import getVenues from '../../../libs/getVenues'
import type { VenueJson } from '../../../../interface'

export default async function VenuePage() {
  const venuesJson: Promise<VenueJson> = getVenues()

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
              Featured Venues
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium venues for your special events
            </p>
          </div>

          <VenueCatalog venuesJson={venuesJson} />
        </div>
      </section>
    </main>
  )
}
