import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getSiteData } from "@/lib/data";

export const metadata = { title: "오시는 길 | 나목교회" };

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
          <h3 className="font-medium text-sm mb-2">주소</h3>
          <p className="text-muted-foreground text-sm">{directions.address}</p>
        </div>

        <Separator />

        <div>
          <h3 className="font-medium text-sm mb-3">교통편</h3>
          <div className="space-y-3">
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
            <h3 className="font-medium text-sm mb-3">주차 안내</h3>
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
        )}
      </div>
    </div>
  );
}
