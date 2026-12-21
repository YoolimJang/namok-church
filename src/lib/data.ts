import { readFileSync } from "fs";
import path from "path";
import { unstable_cache } from "next/cache";
import { isNotionConfigured, fetchBulletins, fetchReflections } from "./notion";

function readJSON(file: string) {
  return JSON.parse(readFileSync(path.join(process.cwd(), "content", file), "utf-8"));
}

export function getSiteData() {
  return readJSON("site.json");
}

async function _getBulletins() {
  if (isNotionConfigured()) {
    try {
      return { bulletins: await fetchBulletins() };
    } catch (e) {
      console.error("Notion bulletins fetch failed, falling back to JSON:", e);
    }
  }
  return readJSON("bulletins.json");
}

async function _getReflections() {
  if (isNotionConfigured()) {
    try {
      return { posts: await fetchReflections() };
    } catch (e) {
      console.error("Notion reflections fetch failed, falling back to JSON:", e);
    }
  }
  return readJSON("reflections.json");
}

export const getBulletins = unstable_cache(_getBulletins, ["bulletins"], {
  revalidate: 60,
});

export const getReflections = unstable_cache(_getReflections, ["reflections"], {
  revalidate: 60,
});
