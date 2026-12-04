"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/images/logo.svg";
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";

const navigation = [
  { name: "Projects", href: "/#portfolio" },
  { name: "Experience", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Contact", href: "/#contact" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white py-5">
      <div className="container flex max-w-6xl items-center justify-between gap-5">
        <Link href="/" aria-label="Muhammad Kamran — home"><Image src={Logo} priority alt="Muhammad Kamran" className="h-auto w-[180px] sm:w-[210px]" /></Link>
        <nav aria-label="Main navigation" className="hidden lg:block"><ul className="flex items-center gap-6">{navigation.map(item => <li key={item.href}><Link href={item.href} className="text-sm font-medium text-slate-700 hover:text-green-800">{item.name}</Link></li>)}</ul></nav>
        <a href="/MUHAMMAD_KAMRAN_Resume.pdf" download className="hidden rounded-md border border-green-700 px-4 py-2 text-sm font-medium text-green-800 hover:bg-green-50 lg:inline-flex">Download CV</a>
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild><button type="button" aria-label="Open navigation" className="flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 text-slate-800"><HamburgerMenuIcon width={22} height={22} aria-hidden="true" /></button></SheetTrigger>
            <SheetContent>
              <SheetTitle>Navigation</SheetTitle>
              <SheetDescription className="sr-only">Explore projects, experience, skills and contact information.</SheetDescription>
              <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-3">
                {navigation.map(item => <SheetClose asChild key={item.href}><Link href={item.href} className="rounded-md px-3 py-3 text-lg font-medium text-slate-800 hover:bg-green-50">{item.name}</Link></SheetClose>)}
                <SheetClose asChild><a href="/MUHAMMAD_KAMRAN_Resume.pdf" download className="mt-3 rounded-md bg-green-700 px-4 py-3 font-medium text-white">Download CV</a></SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
