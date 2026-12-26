const API_KEY = process.env.NOTION_API_KEY!;
const BULLETINS_DB = process.env.NOTION_BULLETINS_DB_ID!;
const REFLECTIONS_DB = process.env.NOTION_REFLECTIONS_DB_ID!;

/* eslint-disable @typescript-eslint/no-explicit-any */

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  "Notion-Version": "2022-06-28",
  "Content-Type": "application/json",
};

async function notionPost(url: string, body: any): Promise<any> {
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  return res.json();
}

async function notionGet(url: string): Promise<any> {
  const res = await fetch(url, { headers });
  return res.json();
}

function titleText(props: any): string {
  const t = props?.["제목"]?.title;
  if (!t) return "";
  return t.map((x: any) => x.plain_text).join("");
}

function dateValue(props: any): string {
  return props?.["날짜"]?.date?.start ?? "";
}

export type TextPart = { text: string; bold: boolean };

export type ContentBlock = {
  type: "heading_2" | "heading_3" | "paragraph" | "numbered_list_item" | "bulleted_list_item" | "divider" | "other";
  text: string;
  parts: TextPart[];
};

function extractParts(richText: any[]): TextPart[] {
  if (!richText) return [];
  return richText.map((t: any) => ({
    text: t.plain_text,
    bold: !!t.annotations?.bold,
  }));
}

async function getPageBlocks(pageId: string): Promise<ContentBlock[]> {
  const data = await notionGet(
    `https://api.notion.com/v1/blocks/${pageId}/children?page_size=100`
  );
  const rawBlocks: { type: string; text: string; parts: TextPart[] }[] = [];
  for (const block of data.results ?? []) {
    const type = block.type as string;
    if (type === "divider") {
      rawBlocks.push({ type: "divider", text: "", parts: [] });
    } else {
      const richText = block[type]?.rich_text ?? [];
      const text = richText.map((t: any) => t.plain_text).join("");
      const parts = extractParts(richText);
      if (
        ["heading_2", "heading_3", "paragraph", "numbered_list_item", "bulleted_list_item"].includes(type)
      ) {
        rawBlocks.push({ type, text, parts });
      } else if (text) {
        rawBlocks.push({ type: "other", text, parts });
      }
    }
  }

  // Strip trailing footer region: walk backwards from the end and remove
  // any blocks that are dividers or paragraphs starting with * or #
  // These recurring items are handled by BulletinFooterSection from site.json
  let cutIdx = rawBlocks.length;
  for (let i = rawBlocks.length - 1; i >= 0; i--) {
    const b = rawBlocks[i];
    const trimmed = b.text.trim();
    if (b.type === "divider" || trimmed.startsWith("*") || trimmed.startsWith("#")) {
      cutIdx = i;
    } else {
      break;
    }
  }
  const result: ContentBlock[] = rawBlocks
    .slice(0, cutIdx)
    .map((b) => ({ type: b.type as ContentBlock["type"], text: b.text, parts: b.parts }));
  return result;
}

async function getPageContentText(pageId: string): Promise<string> {
  const blocks = await getPageBlocks(pageId);
  return blocks.map((b) => b.text).filter(Boolean).join("\n");
}

export async function fetchBulletins() {
  const data = await notionPost(
    `https://api.notion.com/v1/databases/${BULLETINS_DB}/query`,
    {
      filter: { property: "공개", checkbox: { equals: true } },
      sorts: [{ property: "날짜", direction: "descending" }],
    }
  );

  return Promise.all(
    (data.results ?? []).map(async (page: any) => {
      const blocks = await getPageBlocks(page.id);
      return {
        id: page.id,
        date: dateValue(page.properties),
        title: titleText(page.properties),
        blocks,
      };
    })
  );
}

export async function fetchReflections() {
  const data = await notionPost(
    `https://api.notion.com/v1/databases/${REFLECTIONS_DB}/query`,
    {
      filter: { property: "공개", checkbox: { equals: true } },
      sorts: [{ property: "날짜", direction: "descending" }],
    }
  );

  return Promise.all(
    (data.results ?? []).map(async (page: any) => {
      const content = await getPageContentText(page.id);
      return {
        id: page.id,
        title: titleText(page.properties),
        date: dateValue(page.properties),
        content,
      };
    })
  );
}

/* eslint-enable @typescript-eslint/no-explicit-any */

export function isNotionConfigured(): boolean {
  return !!(API_KEY && BULLETINS_DB && REFLECTIONS_DB);
}
