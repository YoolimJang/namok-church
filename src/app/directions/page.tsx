import { readFileSync } from "fs";
import path from "path";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function getSiteData() {
  return JSON.parse(readFileSync(path.join(process.cwd(), "content", "site.json"), "utf-8"));
}

export const metadata = { title: "오시는 길 | 나목교회" };

export default function DirectionsPage() {
  const { directions } = getSiteData();

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">오시는 길</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Kakao Map */}
        <div className="rounded-lg overflow-hidden border min-h-[320px]">
          <iframe
            src="https://map.kakao.com/?urlX=517251&urlY=1113994&itemId=26457877&q=%EC%84%9C%EC%9A%B8+%EC%86%A1%ED%8C%8C%EA%B5%AC+%EA%B0%80%EB%9D%BD%EB%A1%9C40%EA%B8%B8+9&srcid=26457877&map_type=TYPE_MAP"
            width="100%"
            height="100%"
            style={{ minHeight: "320px", border: 0 }}
            allowFullScreen
            loading="lazy"
            title="나목교회 위치"
          />
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <h3 className="font-medium text-sm mb-2">주소</h3>
            <p className="text-muted-foreground text-sm">{directions.address}</p>
          </div>

          <Separator />

          {(directions.phone || directions.email) && (
            <>
              <div>
                <h3 className="font-medium text-sm mb-3">연락처</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  {directions.phone && (
                    <p className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                      </svg>
                      {directions.phone}
                    </p>
                  )}
                  {directions.email && (
                    <p className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <path d="M22 6l-10 7L2 6" />
                      </svg>
                      {directions.email}
                    </p>
                  )}
                </div>
              </div>
              <Separator />
            </>
          )}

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
        </div>
      </div>
    </div>
  );
}
