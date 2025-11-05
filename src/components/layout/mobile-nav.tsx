'use client';

import React, { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, ChevronDown, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { navigation, type NavItem } from '@/lib/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const MobileNavItem = ({ item }: { item: NavItem }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (item.children) {
    return (
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value={item.title} className="border-b-0">
          <AccordionTrigger className="flex w-full items-center justify-between rounded-md py-2 text-left text-lg font-medium hover:no-underline">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="pl-4">
            <ul className="flex flex-col space-y-2">
              {item.children.map((child) => (
                <li key={child.title}>
                  <MobileNavItem item={child} />
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }

  return (
    <Link
      href={item.href}
      target={item.target}
      className="block rounded-md py-2 text-lg font-medium"
    >
      {item.title}
    </Link>
  );
};


export function MobileNav() {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'logo');

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-full max-w-sm">
        <SheetHeader className="mb-4 text-left">
          <SheetTitle>
            <Link href="/" className="flex items-center gap-2">
              {logoImage && (
                <Image
                  src={logoImage.imageUrl}
                  alt="Logo"
                  width={30}
                  height={30}
                  data-ai-hint={logoImage.imageHint}
                />
              )}
              <span className="font-headline text-lg">TimurUpdate</span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col space-y-2">
          {navigation.map((item) => (
            <MobileNavItem key={item.title} item={item} />
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
