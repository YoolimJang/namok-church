import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_API_KEY });

const BULLETINS_DB = process.env.NOTION_BULLETINS_DB_ID!;
const REFLECTIONS_DB = process.env.NOTION_REFLECTIONS_DB_ID!;

/* eslint-disable @typescript-eslint/no-explicit-any */

function titleText(prop: any): string {
  if (!prop?.title) return "";
  return prop.title.map((t: any) => t.plain_text).join("");
}

function dateValue(prop: any): string {
  return prop?.date?.start ?? "";
}

function blockText(block: any): string {
  const data = block[block.type];
  if (!data?.rich_text) return "";
  return data.rich_text.map((t: any) => t.plain_text).join("");
}

export type ContentBlock = {
  type: "heading_2" | "heading_3" | "paragraph" | "numbered_list_item" | "bulleted_list_item" | "divider" | "other";
  text: string;
};

async function getPageBlocks(pageId: string): Promise<ContentBlock[]> {
  const blocks = await notion.blocks.children.list({ block_id: pageId, page_size: 100 });
  const result: ContentBlock[] = [];
  for (const block of blocks.results) {
    if (!("type" in block)) continue;
    const b = block as any;
    const type = b.type as string;
    if (type === "divider") {
      result.push({ type: "divider", text: "" });
    } else if (["heading_2", "heading_3", "paragraph", "numbered_list_item", "bulleted_list_item"].includes(type)) {
      result.push({ type: type as ContentBlock["type"], text: blockText(b) });
    } else {
      const text = blockText(b);
      if (text) result.push({ type: "other", text });
    }
  }
  return result;
}

async function getPageContentText(pageId: string): Promise<string> {
  const blocks = await getPageBlocks(pageId);
  return blocks.map((b) => b.text).filter(Boolean).join("\n");
}

export async function fetchBulletins() {
  const response = await (notion as any).databases.query({
    database_id: BULLETINS_DB,
    filter: { property: "공개", checkbox: { equals: true } },
    sorts: [{ property: "날짜", direction: "descending" }],
  });

  return Promise.all(
    response.results.map(async (page: any) => {
      const props = page.properties;
      const blocks = await getPageBlocks(page.id);
      return {
        id: page.id,
        date: dateValue(props["날짜"]),
        title: titleText(props["제목"]),
        blocks,
      };
    })
  );
}

export async function fetchReflections() {
  const response = await (notion as any).databases.query({
    database_id: REFLECTIONS_DB,
    filter: { property: "공개", checkbox: { equals: true } },
    sorts: [{ property: "날짜", direction: "descending" }],
  });

  return Promise.all(
    response.results.map(async (page: any) => {
      const props = page.properties;
      const content = await getPageContentText(page.id);
      return {
        id: page.id,
        title: titleText(props["제목"]),
        date: dateValue(props["날짜"]),
        content,
      };
    })
  );
}

/* eslint-enable @typescript-eslint/no-explicit-any */

export function isNotionConfigured(): boolean {
  return !!(process.env.NOTION_API_KEY && BULLETINS_DB && REFLECTIONS_DB);
}
