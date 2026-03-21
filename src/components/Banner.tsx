'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

const covers = [
  '/img/cover.jpg',
  '/img/cover2.jpg',
  '/img/cover3.jpg',
  '/img/cover4.jpg',
]

export default function Banner() {
  const [imgIndex, setImgIndex] = useState(0)
  const router = useRouter()
  const { data: session, status } = useSession()

  const handleBannerClick = () => {
    setImgIndex((prev) => (prev + 1) % covers.length)
  }

  return (
    <section
      className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={handleBannerClick}
    >
      <Image
        src={covers[imgIndex]}
        alt="cover"
        fill
        priority
        style={{ objectFit: 'cover' }}
        className="brightness-75"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50 z-10" />
      {status === 'authenticated' && session?.user?.name && (
        <div className="absolute top-4 right-4 z-20 text-white font-semibold text-lg drop-shadow-lg">
          Welcome {session.user.name}
        </div>
      )}
      <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-6 space-y-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight drop-shadow-2xl">
          where every event finds its venue
        </h1>
        <h3 className="text-lg md:text-xl lg:text-2xl font-light leading-relaxed max-w-3xl mx-auto drop-shadow-lg opacity-95">
          Finding the perfect venue has never been easier. Whether it&apos;s a wedding, corporate event, or private party, we connecting people to the perfect place.
        </h3>
      </div>
      <button
        className="absolute bottom-8 right-8 z-20 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-lg rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-2xl"
        onClick={(e) => {
          e.stopPropagation()
          router.push('/venue')
        }}
      >
        Select Venue
      </button>
    </section>
  )
}
