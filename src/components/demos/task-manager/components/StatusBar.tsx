import { BatteryMedium, Signal, Wifi } from 'lucide-react'

export default function StatusBar({ accent }: { accent: boolean }) {
  return (
    <div
      className={`flex h-12 flex-none items-center justify-between px-7.5 text-base font-semibold ${accent ? 'bg-tm-accent text-tm-on-accent' : ''}`}
    >
      <span>9:41</span>
      <div aria-hidden="true" className="flex items-center gap-1">
        <Signal size={16} strokeWidth={3} />
        <Wifi size={16} strokeWidth={3} />
        <BatteryMedium size={22} />
      </div>
    </div>
  )
}
