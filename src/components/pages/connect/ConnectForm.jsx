import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ConnectForm() {
  return (
    <section aria-labelledby="message-heading" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
      <div className="mb-6">
        <h2 id="message-heading" className="text-xl font-medium">Send a message</h2>
        <p className="mt-1 text-sm text-white/50">Form preview — messaging is not available yet.</p>
      </div>
      <div>
        <FieldGroup className="gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="first-name">First name</FieldLabel>
              <Input id="first-name" placeholder="First name" />
            </Field>
            <Field>
              <FieldLabel htmlFor="last-name">Last name</FieldLabel>
              <Input id="last-name" placeholder="Last name" />
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="contact-email">Email</FieldLabel>
            <Input id="contact-email" type="email" placeholder="you@example.com" />
          </Field>
          <Field>
            <FieldLabel htmlFor="message">Message</FieldLabel>
            <Textarea id="message" className="min-h-28 resize-none" placeholder="Tell us what’s on your mind..." />
          </Field>
        </FieldGroup>
        <Button type="button" disabled className="mt-5 w-full bg-[#99ff00] text-black">
          Send message
        </Button>
      </div>
    </section>
  );
}
