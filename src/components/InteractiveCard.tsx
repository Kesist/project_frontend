'use client'

import React, { useState } from 'react'

export default function InteractiveCard({ children }: { children: React.ReactNode }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`w-[280px] h-[340px] rounded-lg overflow-hidden transition-all duration-300 transform ${
        isHovered 
          ? 'bg-neutral-200 shadow-2xl scale-105 -translate-y-2' 
          : 'bg-white shadow-lg hover:shadow-xl'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </div>
  )
}
