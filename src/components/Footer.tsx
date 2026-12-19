import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-base font-medium mb-3">나목교회</h3>
            <p className="text-sm text-muted-foreground">기독교대한감리회</p>
          </div>
          <div>
            <h4 className="text-sm font-medium mb-3">예배안내</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              주일예배 오전 11:00
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium mb-3">오시는 길</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              서울 송파구 가락로40길 9<br />
              (삼정빌딩) 2층
            </p>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex justify-between items-center">
          <p className="text-xs text-muted-foreground">
            &copy; 2024 나목교회. All rights reserved.
          </p>
          <Link href="/admin" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            관리
          </Link>
        </div>
      </div>
    </footer>
  );
}
