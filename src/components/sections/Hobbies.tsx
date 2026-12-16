'use client'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import Card from '../ui/Card'
import { GAME_SLIDE } from '../ui/styles'
import Image from 'next/image'
import { EmptyState } from './EmptyStateHobbies'
import HobbiesLayout from './HobbiesLayout'
import type { Game } from '@/types'

const ARROW_CLASS =
  'z-10 size-10 rounded-none border-2 border-border bg-card text-foreground shadow-pixel hover:bg-primary hover:text-primary-foreground dark:border-border dark:bg-card dark:hover:bg-primary'

interface HobbiesProps {
  games: Game[]
}

export default function Hobbies({ games }: HobbiesProps) {
  return (
    <HobbiesLayout>
      {games.length === 0 ? (
        <EmptyState />
      ) : (
        <Carousel
          className="-mx-2.5 -my-2"
          opts={{
            loop: true,
            align: 'start',
          }}
          plugins={[
            Autoplay({
              delay: 3000,
              stopOnInteraction: false,
            }),
          ]}
        >
          <CarouselContent className="ml-0">
            {games.map((item, index) => (
              <CarouselItem key={index} className={GAME_SLIDE}>
                <Card className="h-full gap-0 p-0">
                  <div className="relative aspect-3/4 bg-muted">
                    {/* sizes is wider than the card: RAWG covers are landscape and get cropped to portrait,
                        so a small file would look blurry. Example: a 200px card needs a 500px wide image */}
                    <Image
                      src={item.background_image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 1024px) 500px, (min-width: 640px) 75vw, 110vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="p-2.5 text-sm font-bold">{item.name}</p>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* Over the covers on small screens, outside of them when there is room */}
          <CarouselPrevious className={`${ARROW_CLASS} left-0 xl:-left-12`} />
          <CarouselNext className={`${ARROW_CLASS} right-0 xl:-right-12`} />
        </Carousel>
      )}
    </HobbiesLayout>
  )
}
