import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getSiteData, getBulletins, getReflections } from "@/lib/data";

export default async function Home() {
  const site = getSiteData();
  const { bulletins } = await getBulletins();
  const { posts } = await getReflections();
  const latestBulletin = bulletins[0];
  const latestPosts = posts.slice(0, 2);

  return (
    <div>
      {/* Hero */}
      <section className="flex items-center justify-center min-h-[75vh]">
        <div className="text-center px-6">
          <svg viewBox="0 0 120 180" className="h-28 w-auto mx-auto mb-10 opacity-80" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="#a1a1aa" strokeWidth="4" strokeLinecap="round">
              <line x1="60" y1="175" x2="60" y2="65" />
              <line x1="60" y1="65" x2="35" y2="15" />
              <line x1="60" y1="65" x2="85" y2="10" />
              <line x1="45" y1="35" x2="20" y2="10" />
              <line x1="60" y1="95" x2="30" y2="65" />
              <line x1="30" y1="65" x2="15" y2="45" />
              <line x1="75" y1="40" x2="100" y2="20" />
              <line x1="60" y1="105" x2="90" y2="75" />
              <line x1="90" y1="75" x2="105" y2="55" />
              <ellipse cx="32" cy="70" rx="3.5" ry="6" fill="#a1a1aa" stroke="none" transform="rotate(-20 32 70)" />
            </g>
          </svg>
          <h1 className="font-serif text-5xl md:text-6xl font-light tracking-wider">
            나목교회
          </h1>
          {site.namokMeaning && (
            <p className="mt-5 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              {site.namokMeaning.split("\n").map((line: string, i: number) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
          )}
          <div className="mt-10 flex gap-3 justify-center">
            <Link href="/about" className={buttonVariants({ variant: "outline", size: "lg" })}>
              교회 소개
            </Link>
            <Link href="/gatherings" className={buttonVariants({ size: "lg" })}>
              예배 안내
            </Link>
          </div>
        </div>
      </section>

      <Separator />

      {/* Worship Times */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-2xl font-light text-center mb-12 tracking-wide">
            예배 안내
          </h2>
          <div className={`grid gap-4 ${site.gatherings.length === 1 ? "max-w-md mx-auto" : site.gatherings.length === 2 ? "grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto" : "grid-cols-1 md:grid-cols-3"}`}>
            {site.gatherings.slice(0, 3).map((g: { name: string; time: string; description: string; location?: string }, i: number) => (
              <Card key={i} className="text-center">
                <CardContent className="pt-8 pb-8">
                  <h3 className="font-serif text-lg mb-2">{g.name}</h3>
                  <p className="text-sm font-medium mb-1">{g.time}</p>
                  {g.location && <p className="text-xs text-muted-foreground mb-2">{g.location}</p>}
                  <p className="text-sm text-muted-foreground">{g.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Reflections */}
      {latestPosts.length > 0 && (
        <section className="py-20 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-serif text-2xl font-light tracking-wide">
                성찰과 말씀
              </h2>
              <Link href="/reflections" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                더 보기 &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {latestPosts.map((post: { id: string; title: string; date: string; content: string }) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow">
                  <Link href={`/reflections/${post.id}`}>
                    <CardContent className="pt-6 pb-6">
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                      <h3 className="font-serif text-xl mb-3 mt-1">{post.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {post.content.split("\n")[0]}
                      </p>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Bulletin */}
      {latestBulletin && (
        <section className="py-20 px-6 border-t border-border">
          <div className="max-w-md mx-auto">
            <Card className="text-center">
              <CardContent className="pt-8 pb-8">
                <p className="text-xs text-muted-foreground mb-1">{latestBulletin.date}</p>
                <h2 className="font-serif text-xl mb-1">{latestBulletin.title}</h2>
                <p className="text-sm text-muted-foreground mb-6">나목교회 주일예배</p>
                <Link href="/bulletin" className={buttonVariants({ size: "lg" }) + " w-full"}>
                  주보 보기
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      )}
    </div>
  );
}
