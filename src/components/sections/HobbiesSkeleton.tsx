import Card from '../ui/Card'
import { GAME_SLIDE } from '../ui/styles'
import HobbiesLayout from './HobbiesLayout'

const EMPTY_CARDS = [1, 2, 3, 4, 5]

export default function HobbiesSkeleton() {
  return (
    <HobbiesLayout>
      {/* Same widths as the real covers, so nothing moves when they arrive */}
      <div className="-mx-2.5 -my-2 flex overflow-hidden">
        {EMPTY_CARDS.map((card) => (
          <div key={card} className={GAME_SLIDE}>
            <Card className="gap-0 p-0">
              <div className="aspect-3/4 animate-pulse bg-muted motion-reduce:animate-none" />
              <div className="p-2.5">
                <div className="h-5 w-2/3 animate-pulse bg-muted motion-reduce:animate-none" />
              </div>
            </Card>
          </div>
        ))}
      </div>
    </HobbiesLayout>
  )
}
