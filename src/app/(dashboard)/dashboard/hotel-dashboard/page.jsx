import ReservationsChart from '@/components/charts/ReservationsChart'
import HotelHeader from '@/components/layout/hotel/HotelHeader'
import HotelInfo from '@/components/layout/hotel/HotelInfo'
import React, { Suspense } from 'react'

export default function page() {
  return (
    <>
    <HotelHeader />
    <section className='grid gap-4'>
      <HotelInfo />
      <div>
        <Suspense fallback={<div className="h-100 w-full max-w-125 rounded-[12px] border border-border bg-background" />}>
          <ReservationsChart />
        </Suspense>
      </div>
    </section>
    </>
  )
}

