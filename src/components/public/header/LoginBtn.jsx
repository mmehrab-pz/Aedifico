
import { Button } from "@/components/ui/button"
import Link from "next/link"
import React from 'react'

export default function LoginBtn() {
  return (
  <Button className={"capitalize"} variant="secondary" size='lg' nativeButton={false} render={<Link href="/login" />}>
    login
  </Button>
  )
}
