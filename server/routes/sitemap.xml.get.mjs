import { defineEventHandler, setHeader } from "h3";
import { renderSitemap } from "../../src/lib/sitemap.ts";

export default defineEventHandler((event) => {
  setHeader(event, "content-type", "application/xml; charset=utf-8");
  setHeader(event, "cache-control", "public, max-age=3600");
  return renderSitemap();
});