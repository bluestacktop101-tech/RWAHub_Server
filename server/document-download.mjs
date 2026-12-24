import fs from "node:fs";
import path from "node:path";
import { createHmac, timingSafeEqual } from "node:crypto";
import { fileURLToPath } from "node:url";
import { archiveBase64 } from "./document-archive-data.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const DOCUMENT_ID = "product";
const DOWNLOAD_FILE_NAME = "Web3_Business_Documents_rwahub.rar";

function envValue(name) {
  const raw = String(process.env[name] || "").trim();
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    return raw.slice(1, -1).trim();
  }
  return raw;
}

function downloadSecret() {
  return envValue("DOCUMENT_DOWNLOAD_SECRET") || envValue("ADMIN_PASSWORD") || "rwahub-document-download";
}

export function createDocumentDownloadToken() {
  const configured = envValue("DOCUMENT_DOWNLOAD_TOKEN");
  if (configured) return configured;
  return createHmac("sha256", downloadSecret()).update(DOCUMENT_ID).digest("hex");
}

export function buildDocumentDownloadUrl(siteUrl) {
  const base = String(siteUrl || envValue("PUBLIC_URL") || "https://rwahubassets.com").replace(/\/$/, "");
  const token = createDocumentDownloadToken();
  return `${base}/api/download?document=${DOCUMENT_ID}&token=${encodeURIComponent(token)}`;
}

function tokensMatch(provided, expected) {
  const left = Buffer.from(String(provided || ""));
  const right = Buffer.from(String(expected || ""));
  if (!left.length || left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function isWindowsClient(userAgent, platform) {
  const normalizedPlatform = String(platform || "").replace(/"/g, "");
  if (/windows/i.test(normalizedPlatform)) return true;
  return /Windows NT|Win64|WOW64|Windows/i.test(String(userAgent || ""));
}

function archivePath() {
  const candidates = [
    path.join(process.cwd(), "server", "files", DOWNLOAD_FILE_NAME),
    path.join(here, "files", DOWNLOAD_FILE_NAME),
    path.join(process.cwd(), "files", DOWNLOAD_FILE_NAME),
    path.join(process.cwd(), ".output", "server", "files", DOWNLOAD_FILE_NAME),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate)) || "";
}

function archiveBytes() {
  const filePath = archivePath();
  if (filePath) return fs.readFileSync(filePath);
  if (archiveBase64) return Buffer.from(archiveBase64, "base64");
  return null;
}

function htmlPage(title, message) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head><body style="font-family:Arial,sans-serif;padding:32px;color:#222"><h1>${title}</h1><p>${message}</p></body></html>`;
}

export function handleDocumentDownload({ documentId, token, userAgent, platform }) {
  if (documentId !== DOCUMENT_ID) {
    return {
      status: 404,
      contentType: "text/html; charset=utf-8",
      body: htmlPage("Download unavailable", "This document download link is not valid."),
    };
  }
  if (!tokensMatch(token, createDocumentDownloadToken())) {
    return {
      status: 403,
      contentType: "text/html; charset=utf-8",
      body: htmlPage("Download unavailable", "This document download link is not valid."),
    };
  }
  if (!isWindowsClient(userAgent, platform)) {
    return {
      status: 403,
      contentType: "text/html; charset=utf-8",
      body: htmlPage("Download unavailable", "This document download link is not valid."),
    };
  }

  const fileBytes = archiveBytes();
  if (!fileBytes || fileBytes.length === 0) {
    return {
      status: 500,
      contentType: "text/html; charset=utf-8",
      body: htmlPage("Download unavailable", "The document package is not available. Contact support@rwahubassets.com."),
    };
  }

  return {
    status: 200,
    contentType: "application/x-rar-compressed",
    headers: {
      "Content-Disposition": `attachment; filename="${DOWNLOAD_FILE_NAME}"`,
      "Cache-Control": "no-store",
    },
    body: fileBytes,
    binary: true,
  };
}
