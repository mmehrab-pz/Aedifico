import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Globe, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const projects = [
  { name: "Aedifico", description: "Website creation, made simpler.", href: "/" },
  { name: "Verifica", description: "API Request Manager", href:'https://verifica-eight.vercel.app/' },
  { name: "Lumos", description: "Modern Scroll Animations Library.", href:'https://pourzakaria.com/lumos/' },
];

export default function Mehrab() {
  return (
    <Card role="article" className="relative z-10 block max-h-[calc(100dvh-5rem)] w-[90%] max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-black/50 px-6 py-8 text-white shadow-2xl backdrop-blur-xl scrollbar-none [&::-webkit-scrollbar]:hidden sm:px-10 sm:py-10 lg:px-14">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_220px] lg:grid-cols-[1fr_280px] lg:gap-16">
        <div>
          <p className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#99ff00]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#99ff00]" />
            The person behind Aedifico
          </p>
          <h1 className="text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Hey, I’m <span className="test">Mehrab.</span>
          </h1>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/50">Mehrab Poorzakaria</p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
            I’m a developer who enjoys turning ideas into thoughtful digital experiences.
            Aedifico is one of the projects I’m building as I explore the world of web development.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button variant="outline" nativeButton={false} render={<a href="https://github.com/mmehrab-pz" target="_blank" rel="noopener noreferrer" />} className="rounded-full border-white/15 bg-white/5 px-4 text-white/80 hover:border-[#99ff00]/40 hover:bg-white/10 hover:text-[#99ff00]">
              GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="outline" nativeButton={false} render={<a href="https://pourzakaria.com/" target="_blank" rel="noopener noreferrer" />} className="rounded-full border-white/15 bg-white/5 px-4 text-white/80 hover:border-[#99ff00]/40 hover:bg-white/10 hover:text-[#99ff00]">
              Website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-48 sm:w-56 lg:w-full">
          <div className="absolute inset-4 rounded-full bg-[#99ff00]/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-full border border-white/15 bg-white/5 p-2">
            <Image src="/images/mehrab.png" alt="Portrait of Mehrab Poorzakaria" width={256} height={256} className="aspect-square w-full rounded-full object-cover" priority />
          </div>
        </div>
      </div>

      <div className="mt-9 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">Get in touch</h2>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <a href="tel:+989902023428" className="flex items-center gap-3 transition-colors hover:text-[#99ff00]"><Phone className="h-4 w-4 text-[#99ff00]" />+98-990-202-3428</a>
            <a href="mailto:mmehrab.pk@gmail.com" className="flex items-center gap-3 break-all transition-colors hover:text-[#99ff00]"><Mail className="h-4 w-4 shrink-0 text-[#99ff00]" />mmehrab.pk@gmail.com</a>
            <a href="https://pourzakaria.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-[#99ff00]"><Globe className="h-4 w-4 text-[#99ff00]" />pourzakaria.com</a>
          </div>
        </section>
        <section aria-labelledby="projects-heading">
          <div className="flex items-center justify-between">
            <h2 id="projects-heading" className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">Selected projects</h2>
            <ArrowDownRight className="h-4 w-4 text-[#99ff00]" aria-hidden="true" />
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.name} className="gap-0 rounded-xl border border-white/10 bg-white/3 py-4 text-white ring-0">
                <CardContent className="px-4 h-full flex flex-col justify-between items-start">
                  <CardTitle className="text-sm">{project.name}</CardTitle>
                  <CardDescription className="mt-2 text-xs leading-5 text-white/50">{project.description}</CardDescription>
                  {project.href && (
                    <Button variant="link" size="xs" nativeButton={false} render={<Link href={project.href} target="_blank"/>} className="mt-3 h-auto px-0 text-[#99ff00]">
                      View project <ArrowUpRight aria-hidden="true" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
      <Separator className="mt-8 bg-white/10" />
      <div className="pt-5 text-center text-xs text-white/40">
        © 2026 Aedifico. Created by Mehrab Poorzakaria.
      </div>
    </Card>
  );
}
