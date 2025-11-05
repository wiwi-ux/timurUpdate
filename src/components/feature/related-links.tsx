'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { relatedLinks } from '@/lib/data';
import { Separator } from '../ui/separator';
import Autoplay from "embla-carousel-autoplay"

export function RelatedLinks() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    <section className="bg-muted/50 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="font-headline text-3xl font-bold text-primary">
            Link Terkait
          </h2>
          <div className="mx-auto mt-2 h-1 w-24 bg-accent" />
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: 'start',
            loop: true,
          }}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          className="w-full"
        >
          <CarouselContent>
            {relatedLinks.map((link) => (
              <CarouselItem key={link.id} className="basis-1/2 md:basis-1/4 lg:basis-1/6">
                <div className="p-1">
                  <Link href={link.url} target="_blank" rel="noopener noreferrer">
                    <Card className="flex h-32 flex-col items-center justify-center p-4 transition-all hover:bg-card hover:shadow-lg hover:-translate-y-1">
                      <CardContent className="flex flex-col items-center justify-center space-y-2 p-0">
                        <div className="relative h-12 w-12">
                            <Image
                              src={link.imageUrl}
                              alt={link.title}
                              fill
                              className="object-contain"
                              data-ai-hint={link.imageHint}
                              sizes="48px"
                            />
                        </div>
                        <p className="text-center text-xs font-semibold text-muted-foreground">{link.title}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
