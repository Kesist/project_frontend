'use client'

import Link from 'next/link'
import { useReducer } from 'react'
import Card from './Card'

type VenueItem = {
  vid: string
  name: string
  imgSrc: string
}

const venues: VenueItem[] = [
  { vid: '001', name: 'The Bloom Pavilion', imgSrc: '/img/bloom.jpg' },
  { vid: '002', name: 'Spark Space', imgSrc: '/img/sparkspace.jpg' },
  { vid: '003', name: 'The Grand Table', imgSrc: '/img/grandtable.jpg' },
]

type RatingState = Map<string, number>
type RatingAction =
  | { type: 'UPDATE_RATING'; venueName: string; rating: number }
  | { type: 'REMOVE_VENUE'; venueName: string }

const initialState: RatingState = new Map(venues.map((v) => [v.name, 0]))

function ratingReducer(state: RatingState, action: RatingAction): RatingState {
  const next = new Map(state)
  if (action.type === 'UPDATE_RATING') {
    next.set(action.venueName, action.rating)
    return next
  }
  if (action.type === 'REMOVE_VENUE') {
    next.delete(action.venueName)
    return next
  }
  return state
}

export default function CardPanel() {
  const [ratings, dispatch] = useReducer(ratingReducer, initialState)

  const handleRatingChange = (venueName: string, newValue: number) => {
    dispatch({ type: 'UPDATE_RATING', venueName, rating: newValue })
  }

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-8 md:gap-10">
        {venues.map((venue) => (
          <Link key={venue.vid} href={`/venue/${venue.vid}`}>
            <Card
              venueName={venue.name}
              imgSrc={venue.imgSrc}
              onRatingChange={handleRatingChange}
            />
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Venue List with Ratings : {ratings.size}</h2>
        <ul className="inline-block text-left space-y-2">
          {Array.from(ratings.entries()).map(([name, rating]) => (
            <li
              key={name}
              data-testid={name}
              className="cursor-pointer px-4 py-2 rounded hover:bg-red-100 transition-colors"
              onClick={() => dispatch({ type: 'REMOVE_VENUE', venueName: name })}
            >
              {name} : {rating}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
