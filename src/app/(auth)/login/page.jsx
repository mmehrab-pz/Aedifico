import LoginForm from '@/components/layout/login/LoginForm'
import { Button } from '@/components/ui/button'
import Puls from '@/components/ui/Puls'
import React from 'react'
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function page() {
  return (
    <main className='relative flex h-dvh flex-col overflow-y-auto px-4 pb-6 pt-20 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6 sm:pt-24'>
        <div className='graph'></div>
        <Button aria-label="Back to home" className={'absolute z-10 top-5 left-4 sm:top-8 sm:left-8'} nativeButton={false} render={<Link href="/" />}>
            <ArrowLeft />
        </Button>
        <LoginForm></LoginForm>
        <Puls></Puls>
    </main>
  )
}
