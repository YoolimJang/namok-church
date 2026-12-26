import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getReflections } from "@/lib/data";

export const metadata = { title: "성찰과 말씀 | 나목교회" };

export default async function ReflectionsPage() {
  const { posts } = await getReflections();
  const latest = posts[0];
  const past = posts.slice(1);

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">성찰과 말씀</h1>

      {/* Latest - full content */}
      {latest && (
        <div className="mb-12">
          <span className="text-xs text-muted-foreground">{latest.date}</span>
          <h2 className="font-serif text-2xl font-light mb-6 mt-2">{latest.title}</h2>

          <Separator className="mb-6" />

          <div className="text-[15px] leading-[1.9] text-muted-foreground">
            {latest.content.split("\n").map((line: string, i: number) => (
              <p key={i} className="mb-4">{line || <br />}</p>
            ))}
          </div>
        </div>
      )}

      {/* Past list */}
      {past.length > 0 && (
        <div>
          <h2 className="font-serif text-lg font-light tracking-wide mb-4">지난 글</h2>
          <div className="space-y-2">
            {past.map((post: { id: string; title: string; date: string; content: string }) => (
              <Link key={post.id} href={`/reflections/${post.id}`}>
                <div className="flex items-center justify-between py-3 px-4 rounded-md hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
                  <div>
                    <p className="text-sm font-medium">{post.title}</p>
                    <p className="text-xs text-muted-foreground">{post.date}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
