import Link from "next/link";
import { readFileSync } from "fs";
import path from "path";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function getReflections() {
  return JSON.parse(readFileSync(path.join(process.cwd(), "content", "reflections.json"), "utf-8"));
}

export const metadata = { title: "성찰과 말씀 | 나목교회" };

export default function ReflectionsPage() {
  const { posts } = getReflections();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">성찰과 말씀</h1>

      <div className="space-y-4">
        {posts.map((post: { id: string; title: string; date: string; content: string; category: string; author: string }) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow">
            <Link href={`/reflections/${post.id}`}>
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="secondary" className="text-xs font-normal">{post.category}</Badge>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                </div>
                <h2 className="font-serif text-xl mb-2">{post.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {post.content.split("\n")[0]}
                </p>
                <p className="text-xs text-muted-foreground mt-4">{post.author}</p>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
