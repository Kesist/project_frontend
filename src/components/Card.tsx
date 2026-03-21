'use client'

import Image from 'next/image';
import InteractiveCard from './InteractiveCard';
import Rating from '@mui/material/Rating';
import { useState } from 'react';

type cardProps = {
    venueName: string
    imgSrc: string
    onRatingChange?: (venueName: string, newValue: number) => void
    rating?: number
    ratingCount?: number
}

export default function Card({ venueName, imgSrc, onRatingChange, rating }: cardProps) {
    const [localRating, setLocalRating] = useState<number>(rating ?? 0);

    const handleRatingChange = (_event: React.SyntheticEvent, newValue: number | null) => {
        const value = newValue ?? 0;
        setLocalRating(value);
        onRatingChange?.(venueName, value);
    };

    const showRating = onRatingChange !== undefined || rating !== undefined;

    return (
        <InteractiveCard>
            <div className="relative w-full h-[65%] overflow-hidden">
                <Image
                    src={imgSrc}
                    alt='Venue Picture'
                    fill
                    style={{ objectFit: 'cover' }}
                    className="transition-transform duration-500 hover:scale-110"
                />
            </div>
            <div className="h-[35%] p-4 flex flex-col items-center justify-center bg-gradient-to-br from-white to-gray-50">
                <h3 className="text-lg font-bold text-blue-700 tracking-tight text-center mb-2">{venueName}</h3>
                {showRating && (
                    <div onClick={(e) => e.stopPropagation()}>
                        <Rating
                            id={`${venueName} Rating`}
                            name={`${venueName} Rating`}
                            data-testid={`${venueName} Rating`}
                            value={localRating}
                            onChange={handleRatingChange}
                        />
                    </div>
                )}
            </div>
        </InteractiveCard>
    );
}
