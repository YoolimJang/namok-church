import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { getReflections } from "@/lib/data";

export const metadata = { title: "성찰과 말씀 | 나목교회" };

export default async function ReflectionsPage() {
  const { posts } = await getReflections();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">성찰과 말씀</h1>

      <div className="space-y-4">
        {posts.map((post: { id: string; title: string; date: string; content: string }) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow">
            <Link href={`/reflections/${post.id}`}>
              <CardContent className="pt-6 pb-6">
                <span className="text-xs text-muted-foreground">{post.date}</span>
                <h2 className="font-serif text-xl mb-2 mt-1">{post.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {post.content.split("\n")[0]}
                </p>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
