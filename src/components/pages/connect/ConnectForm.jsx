import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React from "react";

export default function ConnectForm() {
  return (
    <form action="#">
      <FieldSet>
        <FieldGroup className={'flex flex-col gap-5'}>
          <div className="flex gap-2.5">
            <Field>
              <FieldLabel className={"capitalize"}>first name</FieldLabel>
              <Input
                id="fName"
                type="text"
                placeholder="mehrab"
                className={"capitalize placeholder:capitalize"}
              />
            </Field>
            <Field>
              <FieldLabel className={"capitalize"}>last name</FieldLabel>
              <Input
                id="lName"
                type="text"
                placeholder="pourzakaria"
                className={"capitalize placeholder:capitalize"}
              />
            </Field>
          </div>
          <Field>
            <FieldLabel className={"capitalize"}>email</FieldLabel>
            <Input id="email" type="email" placeholder="example@gmail.com" />
          </Field>
          <Field>
            <FieldLabel className={"capitalize"}>email</FieldLabel>
            <Textarea className="resize-none" placeholder="Add any additional comments"/> 
          </Field>
        </FieldGroup>
      </FieldSet>
      <Button className={'bg-[#99ff00] w-full capitalize mt-5 hover:bg-[#375c00] hover:text-white/90'}>send</Button>
    </form>
  );
}
