'use client'
import { Button } from '@/components/ui/button'
import React from 'react'
import Link from 'next/link';

export default function RegisterBtn() {
  return (
    <Button className={"capitalize"} size='lg' nativeButton={false} render={<Link href="/register" />}>
        sign up
    </Button>
  )
}
