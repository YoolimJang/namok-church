import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_API_KEY });

const BULLETINS_DB = process.env.NOTION_BULLETINS_DB_ID!;
const REFLECTIONS_DB = process.env.NOTION_REFLECTIONS_DB_ID!;

/* eslint-disable @typescript-eslint/no-explicit-any */

function richText(prop: any): string {
  if (!prop?.rich_text) return "";
  return prop.rich_text.map((t: any) => t.plain_text).join("");
}

function titleText(prop: any): string {
  if (!prop?.title) return "";
  return prop.title.map((t: any) => t.plain_text).join("");
}

function dateValue(prop: any): string {
  return prop?.date?.start ?? "";
}

function selectValue(prop: any): string {
  return prop?.select?.name ?? "";
}

async function getPageContent(pageId: string): Promise<string> {
  const blocks = await notion.blocks.children.list({ block_id: pageId, page_size: 100 });
  const lines: string[] = [];
  for (const block of blocks.results) {
    if ("type" in block) {
      const b = block as any;
      const data = b[b.type];
      if (data?.rich_text) {
        lines.push(data.rich_text.map((t: any) => t.plain_text).join(""));
      }
    }
  }
  return lines.join("\n");
}

export async function fetchBulletins() {
  const response = await (notion as any).dataSources.query({
    data_source_id: BULLETINS_DB,
    filter: { property: "공개", checkbox: { equals: true } },
    sorts: [{ property: "날짜", direction: "descending" }],
  });

  return response.results.map((page: any) => {
    const props = page.properties;
    return {
      id: page.id,
      date: dateValue(props["날짜"]),
      title: titleText(props["제목"]),
      worship: {
        hymn1: richText(props["찬송1"]),
        scripture: richText(props["성경봉독"]),
        sermon: richText(props["설교제목"]),
        sermonBy: richText(props["설교자"]),
        hymn2: richText(props["찬송2"]),
      },
      announcements: richText(props["교회소식"]).split("\n").filter(Boolean),
      prayerRequests: richText(props["기도제목"]).split("\n").filter(Boolean),
    };
  });
}

export async function fetchReflections() {
  const response = await (notion as any).dataSources.query({
    data_source_id: REFLECTIONS_DB,
    filter: { property: "공개", checkbox: { equals: true } },
    sorts: [{ property: "날짜", direction: "descending" }],
  });

  return Promise.all(
    response.results.map(async (page: any) => {
      const props = page.properties;
      const content = await getPageContent(page.id);
      return {
        id: page.id,
        title: titleText(props["제목"]),
        author: richText(props["작성자"]),
        date: dateValue(props["날짜"]),
        category: selectValue(props["분류"]),
        excerpt: richText(props["요약"]),
        content,
      };
    })
  );
}

/* eslint-enable @typescript-eslint/no-explicit-any */

export function isNotionConfigured(): boolean {
  return !!(process.env.NOTION_API_KEY && BULLETINS_DB && REFLECTIONS_DB);
}
