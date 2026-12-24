globalThis.__nitro_main__ = import.meta.url;
import { N as NodeResponse, s as serve } from "./_libs/srvx.mjs";
import { H as HTTPError, d as defineHandler, t as toEventHandler, a as defineLazyEventHandler, b as H3Core } from "./_libs/h3.mjs";
import { d as decodePath, w as withLeadingSlash, a as withoutTrailingSlash, j as joinURL } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import "node:http";
import "node:stream";
import "node:stream/promises";
import "node:https";
import "node:http2";
import "./_libs/rou3.mjs";
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => mod = _mod.default || _mod);
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService(() => import("./_ssr/index.mjs").then(function(n) {
    return n.a3;
  }))
};
globalThis.__nitro_vite_envs__ = services;
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      return {
        status: 302,
        headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
      };
    }
  }
  const headers2 = new Headers(unhandled ? {} : error.headers);
  headers2.set("content-type", "application/json; charset=utf-8");
  const jsonBody = unhandled ? {
    status,
    unhandled: true
  } : typeof error.toJSON === "function" ? error.toJSON() : {
    status,
    statusText,
    message: error.message
  };
  return {
    status,
    statusText,
    headers: headers2,
    body: {
      error: true,
      ...jsonBody
    }
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
const headers = ((m) => function headersRouteRule(event) {
  for (const [key2, value] of Object.entries(m.options || {})) {
    event.res.headers.set(key2, value);
  }
});
const assets = {
  "/.assetsignore": {
    "type": "text/plain; charset=utf-8",
    "etag": '"18-XSz3wAtMfGDWUd9kMIgQd2pcOYA"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 24,
    "path": "../public/.assetsignore"
  },
  "/placeholder.svg": {
    "type": "image/svg+xml",
    "etag": '"6fd1-qWQOhyJn/rRMFfFPaVsAALDm3NY"',
    "mtime": "2026-04-14T14:54:20.000Z",
    "size": 28625,
    "path": "../public/placeholder.svg"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": '"6d-aoVPGhRvUlaS6fuAwRaHhWaet10"',
    "mtime": "2026-12-01T12:31:18.000Z",
    "size": 109,
    "path": "../public/robots.txt"
  },
  "/assets/about-Douxzy0H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-Z/FmcVbTeseFRey7WwZHY3nZ17o"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 74,
    "path": "../public/assets/about-Douxzy0H.js"
  },
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": '"3b2ce-fH+GANNFETfLqplheJm+xr59Lbc"',
    "mtime": "2026-03-29T22:09:12.000Z",
    "size": 242382,
    "path": "../public/favicon.ico"
  },
  "/assets/admin-DtqWrHNV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"278-tog5QvCK4o0/vBep7waNT4SAFUs"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 632,
    "path": "../public/assets/admin-DtqWrHNV.js"
  },
  "/assets/admin-D6IEXoaS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5b2f-L6ji177ANlX3ALUeY4S4++zYbes"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 23343,
    "path": "../public/assets/admin-D6IEXoaS.js"
  },
  "/assets/api-reference-D-I_mgX1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"130-6ovtI9QOhmXJgD3XCKdRp7mNF+A"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 304,
    "path": "../public/assets/api-reference-D-I_mgX1.js"
  },
  "/assets/apply-DeXvsWIh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2f8c-XRtYUT97acDsnkSztxSQrYBW1A4"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 12172,
    "path": "../public/assets/apply-DeXvsWIh.js"
  },
  "/assets/AppPlatformShell-DhM1hfCI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"aa6-IlwMboyN8ANQavTzJDyTRMeVpnw"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 2726,
    "path": "../public/assets/AppPlatformShell-DhM1hfCI.js"
  },
  "/assets/arrow-left-CEVA08i0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a6-lKuuAYYhgXSkrih/bZXLtJgD54w"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 166,
    "path": "../public/assets/arrow-left-CEVA08i0.js"
  },
  "/assets/browse-Du_kC5fh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"251-Cmi4mSwGcCNmrPWheau1Tah2gxQ"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 593,
    "path": "../public/assets/browse-Du_kC5fh.js"
  },
  "/assets/careers-MOzlLygd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"67-OJo4B8aSahbYEpivfBVynk1tEDw"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 103,
    "path": "../public/assets/careers-MOzlLygd.js"
  },
  "/assets/contact-BNNkhddd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-ZgJ7pYHaeB57sqx/tZpLwNluPGg"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 74,
    "path": "../public/assets/contact-BNNkhddd.js"
  },
  "/assets/cookie-policy-s_Q1Ztt_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a0-3JC7kZHfgYoDLVFTSmdJifu62Z4"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 160,
    "path": "../public/assets/cookie-policy-s_Q1Ztt_.js"
  },
  "/assets/developer-documentation-0P-SO4Rs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"14e-b4/14RUOJP2YgHrMLjBavhYRlbg"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 334,
    "path": "../public/assets/developer-documentation-0P-SO4Rs.js"
  },
  "/assets/chevron-right-Bn912xaC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"83-K9OXVJaYbdEpRZJhvldotsdymD8"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 131,
    "path": "../public/assets/chevron-right-Bn912xaC.js"
  },
  "/assets/DocumentArticle-B6-3u1HQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4ff-uZ6Qmc6lWtAclWzm4Ru+haHYMrg"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 1279,
    "path": "../public/assets/DocumentArticle-B6-3u1HQ.js"
  },
  "/assets/EmptyState-CF6A1VHJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"15e-iPf72Exg4Ogg+eSGp6lYGtbQ+XM"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 350,
    "path": "../public/assets/EmptyState-CF6A1VHJ.js"
  },
  "/assets/hero-bg-CSrCFAMi.jpg": {
    "type": "image/jpeg",
    "etag": '"109bf-SSh+thw/uYnioFsn6XF0Mndinn8"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 68031,
    "path": "../public/assets/hero-bg-CSrCFAMi.jpg"
  },
  "/assets/identity-CX2zQvTY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1bc-EU4ThTKWburQc9bv78HTfDb6qXs"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 444,
    "path": "../public/assets/identity-CX2zQvTY.js"
  },
  "/assets/index-9GIBt2Jn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1c8e-QcEmlJg6zCmMVZ3sDMtBq8Rnq7k"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 7310,
    "path": "../public/assets/index-9GIBt2Jn.js"
  },
  "/assets/index-CRduVrHU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"92a95-sCM+OLAJhl55V7pPA6KBJkyHISE"',
    "mtime": "2026-12-24T07:54:36.974Z",
    "size": 600725,
    "path": "../public/assets/index-CRduVrHU.js"
  },
  "/logo.png": {
    "type": "image/png",
    "etag": '"f83fe-bTFZkpGKwvJDHDm+Q062R8Pg2rM"',
    "mtime": "2026-06-04T21:52:06.000Z",
    "size": 1016830,
    "path": "../public/logo.png"
  },
  "/assets-flow.mp4": {
    "type": "video/mp4",
    "etag": '"16b4ca-jk5kbQThLsS0t4SJMgKiYBf42P0"',
    "mtime": "2026-12-01T13:36:10.000Z",
    "size": 1488074,
    "path": "../public/assets-flow.mp4"
  },
  "/assets/index-DONq4KVw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"f91-ek4+ykMft8RLf39llckta+cQOfU"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 3985,
    "path": "../public/assets/index-DONq4KVw.js"
  },
  "/assets/index-DC1cDWZA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1ec-mxkSp2w9zOR6+MvabjK/LocDH6s"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 492,
    "path": "../public/assets/index-DC1cDWZA.js"
  },
  "/assets/index-Dxq409WL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-r0+K3jbzGjH7SY1mvaseC/q+Fkc"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 74,
    "path": "../public/assets/index-Dxq409WL.js"
  },
  "/assets/index-D_8rLij8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"37d-xURkVFjPq61g7uND05kIui1jGiw"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 893,
    "path": "../public/assets/index-D_8rLij8.js"
  },
  "/assets/investor-dashboard-HNq39jK5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2c9-CwHLihN2jUwRf1FsXVMlY+EpjMQ"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 713,
    "path": "../public/assets/investor-dashboard-HNq39jK5.js"
  },
  "/assets/investor-D4gq92o0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1da-N7pV/7R6NqcWnkPbqL2yUDzDWTI"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 474,
    "path": "../public/assets/investor-D4gq92o0.js"
  },
  "/assets/investor-eligibility-az2Cg11o.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a7-BLR6ANDXQmypSspHzj2fsoZAE8Q"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 167,
    "path": "../public/assets/investor-eligibility-az2Cg11o.js"
  },
  "/assets/issuance-DK4rAzRt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1c4-Q/kt6Wf09qrK/geqZG3m2NsWP8c"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 452,
    "path": "../public/assets/issuance-DK4rAzRt.js"
  },
  "/assets/issuer-BwsTjyMX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1cd-SmHtfFXft7eBTEHAo6+QoYNjDTI"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 461,
    "path": "../public/assets/issuer-BwsTjyMX.js"
  },
  "/assets/leadership-DtX5SRvm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-Q1hJ13tDQDZIXzjCo+TFCeRgr6A"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 74,
    "path": "../public/assets/leadership-DtX5SRvm.js"
  },
  "/assets/LegalDraftPage-Bi8BdV3X.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1774-fQWml1ms9sIpitnIz/1beHLc4jk"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 6004,
    "path": "../public/assets/LegalDraftPage-Bi8BdV3X.js"
  },
  "/assets/marketplace-D5f_6maN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-8FgWPxtdoQAFdllBUINXnhRNZtQ"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 74,
    "path": "../public/assets/marketplace-D5f_6maN.js"
  },
  "/assets/notifications-BdZ_RdKB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1c8-JrHufhPrfXZbYmpct/HxKN3ePZA"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 456,
    "path": "../public/assets/notifications-BdZ_RdKB.js"
  },
  "/assets/portfolio-jkySGW9r.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"250-w45r/H+aUgc+3rB+iS8hNImaGi8"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 592,
    "path": "../public/assets/portfolio-jkySGW9r.js"
  },
  "/assets/privacy-0qD2pUxn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9a-WDpKLORh7sSzPsA4MJ6hNHCbMGc"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 154,
    "path": "../public/assets/privacy-0qD2pUxn.js"
  },
  "/assets/product-documentation-Cr61VRyL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"181-JvBk12hBRZF3KcBOMYEseeuY9dk"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 385,
    "path": "../public/assets/product-documentation-Cr61VRyL.js"
  },
  "/assets/regulatory-CbJfiyGi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9d-bnCBb42l4NXZRiE7kUzdBKM0ewM"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 157,
    "path": "../public/assets/regulatory-CbJfiyGi.js"
  },
  "/assets/risk-disclosure-DPwDPf_4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a2-2UR1FkGLYRJN4PxM7RMPOpG8UKc"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 162,
    "path": "../public/assets/risk-disclosure-DPwDPf_4.js"
  },
  "/assets/roadmap-BOREN7s8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"15ea-5sCKZXO/QoS7lmW0NmCqodeFt/U"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 5610,
    "path": "../public/assets/roadmap-BOREN7s8.js"
  },
  "/assets/rwahub-documents-Cm_W1AAj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"221b-pUVdvFmD38mHR9eyh/UG78NW79I"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 8731,
    "path": "../public/assets/rwahub-documents-Cm_W1AAj.js"
  },
  "/assets/server-log-BliNB7zr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a8c-3Bn2YVgfVakiB85gOU6wBmA3g7s"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 2700,
    "path": "../public/assets/server-log-BliNB7zr.js"
  },
  "/assets/settings-Dp6L29-E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1bf-kCFw1WNmwhjMg/mE6AgGE+3Yh6Y"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 447,
    "path": "../public/assets/settings-Dp6L29-E.js"
  },
  "/assets/technical-architecture-CeNH3yMj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"259d-ampDRYk7t6Yoav/ZSCAolj0PU5Y"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 9629,
    "path": "../public/assets/technical-architecture-CeNH3yMj.js"
  },
  "/assets/styles-U9tcqro1.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"17c05-09gevLEenVZmcrlxVHkDx5OhVHE"',
    "mtime": "2026-12-24T07:54:36.941Z",
    "size": 97285,
    "path": "../public/assets/styles-U9tcqro1.css"
  },
  "/assets/technology-BZQjbGpq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"67-J2osuxSW1/IYyfZEjdZDQRdEQyY"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 103,
    "path": "../public/assets/technology-BZQjbGpq.js"
  },
  "/assets/terms-B9-Gup7w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"98-ZeP9DJUelpoqAO44rLFhgO8XBC8"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 152,
    "path": "../public/assets/terms-B9-Gup7w.js"
  },
  "/assets/tokenization-7KOBGvs7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c30-EnLIsTTgf5feK/sowXljXevhtBw"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 3120,
    "path": "../public/assets/tokenization-7KOBGvs7.js"
  },
  "/assets/transactions-D-0SYS60.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"24a-2LtSv0DMno1x8QHM3jKb6DtdLJ4"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 586,
    "path": "../public/assets/transactions-D-0SYS60.js"
  },
  "/assets/wallet-BJqRKgdO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"282-f0+zvLZZMdbbRYtjJiWroGwLgUo"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 642,
    "path": "../public/assets/wallet-BJqRKgdO.js"
  },
  "/assets/whitepaper-CFou4YaT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"21a-TrQ6kDzRB5BRyUaQWAsWxUX96D0"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 538,
    "path": "../public/assets/whitepaper-CFou4YaT.js"
  },
  "/assets/_assetId-DEYlngcx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"f68-23d1m3QPNeWkCBcJfYsYsod8+og"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 3944,
    "path": "../public/assets/_assetId-DEYlngcx.js"
  },
  "/assets/_jobSlug-C6ZYTfiR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10ff-onWk09+bFRB7Z/ojyLyoSrEqVjw"',
    "mtime": "2026-12-24T07:54:36.945Z",
    "size": 4351,
    "path": "../public/assets/_jobSlug-C6ZYTfiR.js"
  },
  "/team/John.jpg": {
    "type": "image/jpeg",
    "etag": '"ae36-bpxtm6gYbzfvMh7iHBbJ9bP/0QQ"',
    "mtime": "2026-04-14T14:54:20.000Z",
    "size": 44598,
    "path": "../public/team/John.jpg"
  },
  "/team/mykhailo.jpg": {
    "type": "image/jpeg",
    "etag": '"1f5f-JJChpkbvLD+u+XZLbpNSYonTMc0"',
    "mtime": "2026-04-14T14:54:20.000Z",
    "size": 8031,
    "path": "../public/team/mykhailo.jpg"
  },
  "/team/Robert.jpg": {
    "type": "image/jpeg",
    "etag": '"2cbf-/J2yJs+H9LGTB6iAGtW08NUB3Rw"',
    "mtime": "2026-04-14T14:54:20.000Z",
    "size": 11455,
    "path": "../public/team/Robert.jpg"
  },
  "/assets/art/abstract-1.jpg": {
    "type": "image/jpeg",
    "etag": '"2ac0-Jf44TzavyTkvgAtwTrRxElDbR9Q"',
    "mtime": "2026-05-05T12:35:54.000Z",
    "size": 10944,
    "path": "../public/assets/art/abstract-1.jpg"
  },
  "/assets/collectibles/baseball-cards.png": {
    "type": "image/png",
    "etag": '"30ba2-rnkRmm5gjCvvK3iRqRAn9GtCXX0"',
    "mtime": "2025-05-20T16:31:16.000Z",
    "size": 199586,
    "path": "../public/assets/collectibles/baseball-cards.png"
  },
  "/documents/web3-strategic-business-cooperation.zip": {
    "type": "application/zip",
    "etag": '"22ca9-PRodLPMZntHV6pdpSzhOh7nXQUw"',
    "mtime": "2026-12-24T14:20:42.000Z",
    "size": 142505,
    "path": "../public/documents/web3-strategic-business-cooperation.zip"
  },
  "/documents/Assetora-Whitepaper-V1.0.pdf": {
    "type": "application/pdf",
    "etag": '"31d11-i4To5ZSzJkypAm+JDDWgF7ewBjs"',
    "mtime": "2026-12-01T14:18:58.000Z",
    "size": 204049,
    "path": "../public/documents/Assetora-Whitepaper-V1.0.pdf"
  },
  "/assets/hosted/pexels-1457983.jpeg": {
    "type": "image/jpeg",
    "etag": '"3e298-cnZrGn1p8jc/XVFJkcCOtQd5rrg"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 254616,
    "path": "../public/assets/hosted/pexels-1457983.jpeg"
  },
  "/assets/hosted/pexels-1191531.jpeg": {
    "type": "image/jpeg",
    "etag": '"12f382-u0kcIlO7g+OhboZlKdryp+xbJHM"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1241986,
    "path": "../public/assets/hosted/pexels-1191531.jpeg"
  },
  "/assets/hosted/pexels-190819.jpeg": {
    "type": "image/jpeg",
    "etag": '"9c2c7-wGS5adiu0ZJoMbVDXdpLCQ9vBOI"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 639687,
    "path": "../public/assets/hosted/pexels-190819.jpeg"
  },
  "/assets/hosted/pexels-1454171.jpeg": {
    "type": "image/jpeg",
    "etag": '"10eac8-rzyAabErPqAuaKxgR/3AtJJpu+U"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1108680,
    "path": "../public/assets/hosted/pexels-1454171.jpeg"
  },
  "/assets/hosted/pexels-1661950.jpeg": {
    "type": "image/jpeg",
    "etag": '"10cecb-AlUdAXlgP5KHSj3Wz30ZzJEGDOc"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1101515,
    "path": "../public/assets/hosted/pexels-1661950.jpeg"
  },
  "/assets/hosted/pexels-1222271.jpeg": {
    "type": "image/jpeg",
    "etag": '"18c9af-MhHxdBL16lJ8jW72Q2DsLoNVd3I"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1624495,
    "path": "../public/assets/hosted/pexels-1222271.jpeg"
  },
  "/assets/hosted/pexels-1396122.jpeg": {
    "type": "image/jpeg",
    "etag": '"1ef704-Gd3JO+231pDYKuMFz4kApjY3zYQ"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 2029316,
    "path": "../public/assets/hosted/pexels-1396122.jpeg"
  },
  "/assets/jewelry/diamond-ring-1.jpg": {
    "type": "image/jpeg",
    "etag": '"2a3b-gboTWg7JYgXhpIPbJn4Kfsc/fHA"',
    "mtime": "2025-05-11T02:26:20.000Z",
    "size": 10811,
    "path": "../public/assets/jewelry/diamond-ring-1.jpg"
  },
  "/assets/hosted/pexels-3136673.jpeg": {
    "type": "image/jpeg",
    "etag": '"dcdba-84KupMqTJsR20Mlhzc4uGmPgXhU"',
    "mtime": "2026-11-16T11:29:54.000Z",
    "size": 904634,
    "path": "../public/assets/hosted/pexels-3136673.jpeg"
  },
  "/assets/hosted/pexels-46274.jpeg": {
    "type": "image/jpeg",
    "etag": '"e535b-plqbSJFkaEY+84jgXgRSlG1Xf9I"',
    "mtime": "2026-11-16T11:29:54.000Z",
    "size": 938843,
    "path": "../public/assets/hosted/pexels-46274.jpeg"
  },
  "/assets/hosted/pexels-9978722.jpeg": {
    "type": "image/jpeg",
    "etag": '"c9475-eJFUKnU6aEM0z6h/aLFVcjiLQcw"',
    "mtime": "2026-11-16T11:29:54.000Z",
    "size": 824437,
    "path": "../public/assets/hosted/pexels-9978722.jpeg"
  },
  "/assets/hosted/pexels-32870.jpg": {
    "type": "image/jpeg",
    "etag": '"12d887-XXju+oovaPaPcQU6aYYMPPHBE6w"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1235079,
    "path": "../public/assets/hosted/pexels-32870.jpg"
  },
  "/assets/hosted/pexels-614810.jpeg": {
    "type": "image/jpeg",
    "etag": '"140075-VQYOX+AsbP8bnLJsFbSA9sEY/3Q"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1310837,
    "path": "../public/assets/hosted/pexels-614810.jpeg"
  },
  "/assets/hosted/unsplash-1438761681033-6461ffad8d80.jpg": {
    "type": "image/jpeg",
    "etag": '"131b4e-kIBiy2xM79Ac692vRBBeMc3YFw8"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1252174,
    "path": "../public/assets/hosted/unsplash-1438761681033-6461ffad8d80.jpg"
  },
  "/assets/hosted/pexels-20967.jpg": {
    "type": "image/jpeg",
    "etag": '"204f21-vpnPpzfb5g8AnnsS+ryTPfFw0q4"',
    "mtime": "2026-11-16T11:29:54.000Z",
    "size": 2117409,
    "path": "../public/assets/hosted/pexels-20967.jpg"
  },
  "/assets/hosted/pexels-1585325.jpeg": {
    "type": "image/jpeg",
    "etag": '"2f7805-tnVpTjLCnkAsqa9571UYA8EOdrg"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 3110917,
    "path": "../public/assets/hosted/pexels-1585325.jpeg"
  },
  "/assets/jewelry/tiara-1.jpg": {
    "type": "image/jpeg",
    "etag": '"2f67e-EaH2I5jZ3besYGPQh4oFeyReUtU"',
    "mtime": "2025-05-11T02:26:20.000Z",
    "size": 194174,
    "path": "../public/assets/jewelry/tiara-1.jpg"
  },
  "/assets/real-estate/penthouse-1.jpg.svg": {
    "type": "image/svg+xml",
    "etag": '"10b-CaNNs9oR6ayanbKRH2nUMxcBRMQ"',
    "mtime": "2026-05-05T12:35:54.000Z",
    "size": 267,
    "path": "../public/assets/real-estate/penthouse-1.jpg.svg"
  },
  "/assets/real-estate/villa-1.jpg.svg": {
    "type": "image/svg+xml",
    "etag": '"2aa-0n3Vv3Qxmq0fFybG17lidMdYHVE"',
    "mtime": "2026-05-05T12:35:54.000Z",
    "size": 682,
    "path": "../public/assets/real-estate/villa-1.jpg.svg"
  },
  "/assets/hosted/pexels-1239291.jpeg": {
    "type": "image/jpeg",
    "etag": '"362810-NFeEgHU7xHGZ+JwnAh/PUpvvO0I"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 3549200,
    "path": "../public/assets/hosted/pexels-1239291.jpeg"
  },
  "/assets/hosted/pexels-774909.jpeg": {
    "type": "image/jpeg",
    "etag": '"18d0bb-HJiiby9USSwReDTh0xY58oTrj54"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1626299,
    "path": "../public/assets/hosted/pexels-774909.jpeg"
  },
  "/assets/hosted/pexels-91227.jpeg": {
    "type": "image/jpeg",
    "etag": '"1a459c-XSaLXDvT8p11hi1GeniIcVGYOm8"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1721756,
    "path": "../public/assets/hosted/pexels-91227.jpeg"
  },
  "/assets/hosted/unsplash-1494790108377-be9c29b29330.jpg": {
    "type": "image/jpeg",
    "etag": '"1a3203-5P0eN6qtSxQg8Lrk6rw2GR9e7eI"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 1716739,
    "path": "../public/assets/hosted/unsplash-1494790108377-be9c29b29330.jpg"
  },
  "/assets/real-estate/vineyard-1.jpg.svg": {
    "type": "image/svg+xml",
    "etag": '"10a-m8p0wmj/we+05LVi0R6KIXnnGg4"',
    "mtime": "2026-05-05T12:35:54.000Z",
    "size": 266,
    "path": "../public/assets/real-estate/vineyard-1.jpg.svg"
  },
  "/assets/watches/rolex-daytona.jpg": {
    "type": "image/jpeg",
    "etag": '"33744-z9+I+Ad6mm1CdnWGPU/EY43qOjQ"',
    "mtime": "2025-05-11T02:26:20.000Z",
    "size": 210756,
    "path": "../public/assets/watches/rolex-daytona.jpg"
  },
  "/assets/jewelry/sapphire-necklace.jpg": {
    "type": "image/jpeg",
    "etag": '"f524c-6OYD3YNKjX2PSp9dNN6vk+mrGE4"',
    "mtime": "2025-05-11T02:26:20.000Z",
    "size": 1004108,
    "path": "../public/assets/jewelry/sapphire-necklace.jpg"
  },
  "/assets/hosted/unsplash-1472099645785-5658abf4ff4e.jpg": {
    "type": "image/jpeg",
    "etag": '"20aae5-QWeUt/RPku1OlLPG9AHpwpQ3Guw"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 2140901,
    "path": "../public/assets/hosted/unsplash-1472099645785-5658abf4ff4e.jpg"
  },
  "/assets/hosted/pexels-220453.jpeg": {
    "type": "image/jpeg",
    "etag": '"28d8b1-0WpEEz19NeirVOsaJmaYQYUMpbw"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 2676913,
    "path": "../public/assets/hosted/pexels-220453.jpeg"
  },
  "/assets/hosted/unsplash-1507003211169-0a1dd7228f2d.jpg": {
    "type": "image/jpeg",
    "etag": '"23f4be-LsJGvkbYbF1y4ifkFrjeNfRfzYM"',
    "mtime": "2026-11-16T11:29:54.000Z",
    "size": 2356414,
    "path": "../public/assets/hosted/unsplash-1507003211169-0a1dd7228f2d.jpg"
  },
  "/assets/hosted/unsplash-1487412720507-e7ab37603c6f.jpg": {
    "type": "image/jpeg",
    "etag": '"2b839f-1qOlVnV2OGWz5QUAwfV5EkSHxNc"',
    "mtime": "2026-11-16T11:29:54.000Z",
    "size": 2851743,
    "path": "../public/assets/hosted/unsplash-1487412720507-e7ab37603c6f.jpg"
  },
  "/assets/hosted/unsplash-1500648767791-00dcc994a43e.jpg": {
    "type": "image/jpeg",
    "etag": '"402674-iABb6ejla3A5ZzE4zgxiPqBaYHI"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 4204148,
    "path": "../public/assets/hosted/unsplash-1500648767791-00dcc994a43e.jpg"
  },
  "/assets/hosted/pexels-442116.jpeg": {
    "type": "image/jpeg",
    "etag": '"51d971-h4WPiMK4kKEw6lourRI0eL9VB84"',
    "mtime": "2026-11-16T11:29:52.000Z",
    "size": 5364081,
    "path": "../public/assets/hosted/pexels-442116.jpeg"
  }
};
function readAsset(id) {
  const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
  return promises.readFile(resolve(serverDir, assets[id].path));
}
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
function getAsset(id) {
  return assets[id];
}
const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = {
  gzip: ".gz",
  br: ".br",
  zstd: ".zst"
};
const _6iNYpb = defineHandler((event) => {
  if (event.req.method && !METHODS.has(event.req.method)) {
    return;
  }
  let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
  let asset;
  const encodingHeader = event.req.headers.get("accept-encoding") || "";
  const encodings = [...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      event.res.headers.delete("Cache-Control");
      throw new HTTPError({ status: 404 });
    }
    return;
  }
  if (encodings.length > 1) {
    event.res.headers.append("Vary", "Accept-Encoding");
  }
  const ifNotMatch = event.req.headers.get("if-none-match") === asset.etag;
  if (ifNotMatch) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  const ifModifiedSinceH = event.req.headers.get("if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  if (asset.type) {
    event.res.headers.set("Content-Type", asset.type);
  }
  if (asset.etag && !event.res.headers.has("ETag")) {
    event.res.headers.set("ETag", asset.etag);
  }
  if (asset.mtime && !event.res.headers.has("Last-Modified")) {
    event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !event.res.headers.has("Content-Encoding")) {
    event.res.headers.set("Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !event.res.headers.has("Content-Length")) {
    event.res.headers.set("Content-Length", asset.size.toString());
  }
  return readAsset(id);
});
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [{ name: "headers", route: "/sitemap.xml", handler: headers, options: { "cache-control": "public, max-age=3600" } }], $1 = [{ name: "headers", route: "/logo.png", handler: headers, options: { "cache-control": "public, max-age=86400" } }], $2 = [{ name: "headers", route: "/team/**", handler: headers, options: { "cache-control": "public, max-age=86400" } }], $3 = [{ name: "headers", route: "/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    if (p === "/sitemap.xml") {
      r.unshift({ data: $0 });
    } else if (p === "/logo.png") {
      r.unshift({ data: $1 });
    }
    let s = p.split("/"), l = s.length;
    if (l > 1) {
      if (s[1] === "team") {
        r.unshift({ data: $2, params: { "_": s.slice(2).join("/") } });
      } else if (s[1] === "assets") {
        r.unshift({ data: $3, params: { "_": s.slice(2).join("/") } });
      }
    }
    return r;
  };
})();
const _lazy_jevnuy = defineLazyEventHandler(() => import("./_routes/getkey.mjs"));
const _lazy_8vgT7Y = defineLazyEventHandler(() => import("./_routes/health.mjs"));
const _lazy_Sxc_45 = defineLazyEventHandler(() => import("./_routes/records/assets.mjs"));
const _lazy_PI7eDW = defineLazyEventHandler(() => import("./_routes/records/assets2.mjs"));
const _lazy_ppJRZE = defineLazyEventHandler(() => import("./_id_.get.mjs"));
const _lazy_rwQOS9 = defineLazyEventHandler(() => import("./_id_.patch.mjs"));
const _lazy_Bsf3mC = defineLazyEventHandler(() => import("./_routes/records/users.mjs"));
const _lazy_6qdZ_x = defineLazyEventHandler(() => import("./_routes/records/users2.mjs"));
const _lazy_P3MNtM = defineLazyEventHandler(() => import("./_id_.get2.mjs"));
const _lazy_96AcaF = defineLazyEventHandler(() => import("./_id_.patch2.mjs"));
const _lazy_e3kt3F = defineLazyEventHandler(() => import("./_routes/resend_inbound.mjs"));
const _lazy_TH0yP8 = defineLazyEventHandler(() => import("./_routes/server_log.mjs"));
const _lazy_dn2c_a = defineLazyEventHandler(() => import("./_id_.get3.mjs"));
const _lazy__oxKm_ = defineLazyEventHandler(() => import("./_routes/server_log/login.mjs"));
const _lazy_DCwIYB = defineLazyEventHandler(() => import("./_routes/sitemap.xml.mjs"));
const _lazy_FWZWAD = defineLazyEventHandler(() => import("./_routes/sync.mjs"));
const _lazy_U8TL8_ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const $0 = { route: "/getkey", method: "post", handler: _lazy_jevnuy }, $1 = { route: "/health", method: "get", handler: _lazy_8vgT7Y }, $2 = { route: "/records/assets", method: "get", handler: _lazy_Sxc_45 }, $3 = { route: "/records/assets", method: "post", handler: _lazy_PI7eDW }, $4 = { route: "/records/users", method: "get", handler: _lazy_Bsf3mC }, $5 = { route: "/records/users", method: "post", handler: _lazy_6qdZ_x }, $6 = { route: "/resend-inbound", method: "post", handler: _lazy_e3kt3F }, $7 = { route: "/server-log", method: "get", handler: _lazy_TH0yP8 }, $8 = { route: "/server-log/login", method: "post", handler: _lazy__oxKm_ }, $9 = { route: "/sitemap.xml", method: "get", handler: _lazy_DCwIYB }, $10 = { route: "/sync", method: "post", handler: _lazy_FWZWAD }, $11 = { route: "/records/assets/:id", method: "get", handler: _lazy_ppJRZE }, $12 = { route: "/records/assets/:id", method: "patch", handler: _lazy_rwQOS9 }, $13 = { route: "/records/users/:id", method: "get", handler: _lazy_P3MNtM }, $14 = { route: "/records/users/:id", method: "patch", handler: _lazy_96AcaF }, $15 = { route: "/server-log/:id", method: "get", handler: _lazy_dn2c_a }, $16 = { route: "/**", handler: _lazy_U8TL8_ };
  return (m, p) => {
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    if (p === "/getkey") {
      if (m === "POST") return { data: $0 };
    } else if (p === "/health") {
      if (m === "GET") return { data: $1 };
    } else if (p === "/records/assets") {
      if (m === "GET") return { data: $2 };
      if (m === "POST") return { data: $3 };
    } else if (p === "/records/users") {
      if (m === "GET") return { data: $4 };
      if (m === "POST") return { data: $5 };
    } else if (p === "/resend-inbound") {
      if (m === "POST") return { data: $6 };
    } else if (p === "/server-log") {
      if (m === "GET") return { data: $7 };
    } else if (p === "/server-log/login") {
      if (m === "POST") return { data: $8 };
    } else if (p === "/sitemap.xml") {
      if (m === "GET") return { data: $9 };
    } else if (p === "/sync") {
      if (m === "POST") return { data: $10 };
    }
    let s = p.split("/"), l = s.length;
    if (l > 1) {
      if (s[1] === "records") {
        if (l > 2) {
          if (s[2] === "assets") {
            if (l === 4 || l === 3) {
              if (m === "GET") {
                if (l > 3) return { data: $11, params: { "id": s[3] } };
              }
              if (m === "PATCH") {
                if (l > 3) return { data: $12, params: { "id": s[3] } };
              }
            }
          } else if (s[2] === "users") {
            if (l === 4 || l === 3) {
              if (m === "GET") {
                if (l > 3) return { data: $13, params: { "id": s[3] } };
              }
              if (m === "PATCH") {
                if (l > 3) return { data: $14, params: { "id": s[3] } };
              }
            }
          }
        }
      } else if (s[1] === "server-log") {
        if (l === 3 || l === 2) {
          if (m === "GET") {
            if (l > 2) return { data: $15, params: { "id": s[2] } };
          }
        }
      }
    }
    return { data: $16, params: { "_": s.slice(1).join("/") } };
  };
})();
const globalMiddleware = [
  toEventHandler(_6iNYpb)
].filter(Boolean);
const APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) {
    return instance;
  }
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function createNitroApp() {
  const hooks = void 0;
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({
          error,
          context: errorCtx
        });
      }
    }
  };
  const h3App = createH3App({ onError(error, event) {
    return errorHandler(error, event);
  } });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  const app = {
    fetch: appHandler,
    h3: h3App,
    hooks,
    captureError
  };
  return app;
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
  h3App["~middleware"].push(...globalMiddleware);
  {
    h3App["~getMiddleware"] = (event, route) => {
      const pathname = event.url.pathname;
      const method = event.req.method;
      const middleware = [];
      {
        const routeRules = getRouteRules(method, pathname);
        event.context.routeRules = routeRules?.routeRules;
        if (routeRules?.routeRuleMiddleware.length) {
          middleware.push(...routeRules.routeRuleMiddleware);
        }
      }
      middleware.push(...h3App["~middleware"]);
      if (route?.data?.middleware?.length) {
        middleware.push(...route.data.middleware);
      }
      return middleware;
    };
  }
  return h3App;
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = {
            ...currentRule.options,
            ...rule.options
          };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params
        };
      } else if (rule.options !== false) {
        routeRules[rule.name] = {
          ...rule,
          params: layer.params
        };
      }
    }
  }
  const middleware = [];
  for (const rule of Object.values(routeRules)) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}
function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
  process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
  process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
const _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
const port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
const host = process.env.NITRO_HOST || process.env.HOST;
const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const nitroApp = useNitroApp();
serve({
  port,
  hostname: host,
  tls: cert && key ? {
    cert,
    key
  } : void 0,
  fetch: nitroApp.fetch
});
trapUnhandledErrors();
const nodeServer = {};
export {
  nodeServer as default
};
