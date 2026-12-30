import { Button } from "@/components/dashboard-ui/button"
import { Field } from "@/components/dashboard-ui/field"
import { Input } from "@/components/dashboard-ui/input"

export function SearchBox() {
  return (
    <Field orientation="horizontal" className="min-w-0">
      <Input type="search" placeholder="Search..." />
      <Button className="hidden sm:inline-flex">Search</Button>
    </Field>
  )
}

