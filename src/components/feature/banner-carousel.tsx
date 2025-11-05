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
import { banners } from '@/lib/data';
import Autoplay from "embla-carousel-autoplay"

export function BannerCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <section className="w-full py-6 md:py-8">
      <div className="container mx-auto px-4">
        <Carousel 
          plugins={[plugin.current]}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {banners.map((banner) => (
              <CarouselItem key={banner.id}>
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <Link href={banner.link}>
                    <div className="relative aspect-[16/6] w-full">
                      <Image
                        src={banner.imageUrl}
                        alt={banner.title}
                        fill
                        className="object-cover"
                        data-ai-hint={banner.imageHint}
                        sizes="100vw"
                      />
                    </div>
                  </Link>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 transform text-white" />
          <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 transform text-white" />
        </Carousel>
      </div>
    </section>
  );
}
