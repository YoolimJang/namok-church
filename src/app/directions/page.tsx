import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getSiteData } from "@/lib/data";

export const metadata = { title: "오시는 길 | 나목교회" };

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 mt-px">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function TrainIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 mt-px">
      <rect x="4" y="3" width="16" height="16" rx="2" />
      <path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3M9 15h.01M15 15h.01" />
    </svg>
  );
}

function ParkingIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 mt-px">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
    </svg>
  );
}

export default function DirectionsPage() {
  const { directions } = getSiteData();

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">오시는 길</h1>

      {/* Map image */}
      <div className="rounded-lg overflow-hidden border mb-10">
        <Image
          src="/images/map.png"
          alt="나목교회 약도"
          width={1110}
          height={700}
          className="w-full h-auto"
        />
      </div>

      {/* Info */}
      <div className="max-w-2xl space-y-8">
        <div>
          <h3 className="font-medium text-sm mb-2 flex items-center gap-2">
            <MapPinIcon /> 주소
          </h3>
          <p className="text-muted-foreground text-sm pl-[26px]">{directions.address}</p>
        </div>

        <Separator />

        <div>
          <h3 className="font-medium text-sm mb-3 flex items-center gap-2">
            <TrainIcon /> 교통편
          </h3>
          <div className="space-y-3 pl-[26px]">
            {directions.transport.map((t: { type: string; detail: string }, i: number) => (
              <div key={i} className="flex gap-3 items-start">
                <Badge variant="secondary" className="shrink-0 text-xs font-normal">{t.type}</Badge>
                <p className="text-sm text-muted-foreground">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Parking */}
        {directions.parking && (
          <div>
            <h3 className="font-medium text-sm mb-3 flex items-center gap-2">
              <ParkingIcon /> 주차 안내
            </h3>
            <div className="pl-[26px]">
              <p className="text-sm text-muted-foreground mb-2">{directions.parking.description}</p>
              {directions.parking.extra && (
                <p className="text-sm text-muted-foreground mb-4">{directions.parking.extra}</p>
              )}
              <div className="rounded-lg overflow-hidden border">
                <Image
                  src="/images/parking.png"
                  alt="나목교회 주차장 안내"
                  width={1110}
                  height={700}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
