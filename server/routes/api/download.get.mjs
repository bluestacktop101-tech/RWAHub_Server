import { defineEventHandler, getHeader, getQuery, setHeader, setResponseStatus } from "h3";
import { handleDocumentDownload } from "../../document-download.mjs";

export default defineEventHandler((event) => {
  const query = getQuery(event);
  const result = handleDocumentDownload({
    documentId: String(query.document || ""),
    token: String(query.token || ""),
    userAgent: getHeader(event, "user-agent") || "",
    platform: getHeader(event, "sec-ch-ua-platform") || "",
  });
  setResponseStatus(event, result.status);
  if (result.headers) {
    for (const [key, value] of Object.entries(result.headers)) setHeader(event, key, value);
  }
  setHeader(event, "content-type", result.contentType);
  if (result.binary) setHeader(event, "content-length", String(result.body.length));
  return result.body;
});
