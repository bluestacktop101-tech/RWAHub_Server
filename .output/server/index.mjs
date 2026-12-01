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
    "mtime": "2026-12-01T20:32:29.013Z",
    "size": 24,
    "path": "../public/.assetsignore"
  },
  "/placeholder.svg": {
    "type": "image/svg+xml",
    "etag": '"6fd1-qWQOhyJn/rRMFfFPaVsAALDm3NY"',
    "mtime": "2026-04-14T21:54:21.000Z",
    "size": 28625,
    "path": "../public/placeholder.svg"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": '"6d-aoVPGhRvUlaS6fuAwRaHhWaet10"',
    "mtime": "2026-12-01T20:31:18.119Z",
    "size": 109,
    "path": "../public/robots.txt"
  },
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": '"3b2ce-fH+GANNFETfLqplheJm+xr59Lbc"',
    "mtime": "2026-03-30T05:09:12.247Z",
    "size": 242382,
    "path": "../public/favicon.ico"
  },
  "/team/John.jpg": {
    "type": "image/jpeg",
    "etag": '"ae36-bpxtm6gYbzfvMh7iHBbJ9bP/0QQ"',
    "mtime": "2026-04-14T21:54:21.000Z",
    "size": 44598,
    "path": "../public/team/John.jpg"
  },
  "/team/mykhailo.jpg": {
    "type": "image/jpeg",
    "etag": '"1f5f-JJChpkbvLD+u+XZLbpNSYonTMc0"',
    "mtime": "2026-04-14T21:54:21.000Z",
    "size": 8031,
    "path": "../public/team/mykhailo.jpg"
  },
  "/team/Robert.jpg": {
    "type": "image/jpeg",
    "etag": '"2cbf-/J2yJs+H9LGTB6iAGtW08NUB3Rw"',
    "mtime": "2026-04-14T21:54:21.000Z",
    "size": 11455,
    "path": "../public/team/Robert.jpg"
  },
  "/assets/about-C04i2MYM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-o/5Gm3pXfIua1bmOmkpiRWZ7/E0"',
    "mtime": "2026-12-01T20:32:28.975Z",
    "size": 74,
    "path": "../public/assets/about-C04i2MYM.js"
  },
  "/assets/admin-C4jHw0JW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"46f0-p8xPMy1FxOBxoNNbREQTbbpySQY"',
    "mtime": "2026-12-01T20:32:28.932Z",
    "size": 18160,
    "path": "../public/assets/admin-C4jHw0JW.js"
  },
  "/assets/admin-DBUUKbaW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"278-fYyhoEsvyLbf/knLcaSAzBBYzzY"',
    "mtime": "2026-12-01T20:32:28.941Z",
    "size": 632,
    "path": "../public/assets/admin-DBUUKbaW.js"
  },
  "/assets/apply-DRmO4PmP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2eec-4mIBVhzU9lahshd/FcxjAOexRws"',
    "mtime": "2026-12-01T20:32:28.940Z",
    "size": 12012,
    "path": "../public/assets/apply-DRmO4PmP.js"
  },
  "/assets/AppPlatformShell-BJZAT-xQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a92-81H80up4IR8n85GFq6A9KzR3YoQ"',
    "mtime": "2026-12-01T20:32:28.975Z",
    "size": 2706,
    "path": "../public/assets/AppPlatformShell-BJZAT-xQ.js"
  },
  "/assets/arrow-left-ClrSdp14.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a6-AC6EPqgqpGPkw/cAWJklzIFltdA"',
    "mtime": "2026-12-01T20:32:29.009Z",
    "size": 166,
    "path": "../public/assets/arrow-left-ClrSdp14.js"
  },
  "/assets/AssetTokenizationLifecycle-A3Fkb6oT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"aa3-m0ZA86Bv1WevjY73YcdksfoGX88"',
    "mtime": "2026-12-01T20:32:28.998Z",
    "size": 2723,
    "path": "../public/assets/AssetTokenizationLifecycle-A3Fkb6oT.js"
  },
  "/assets/browse-D1eyAeVO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"251-KMU/mIYMrQOXaU2OdcciwZW49F0"',
    "mtime": "2026-12-01T20:32:28.941Z",
    "size": 593,
    "path": "../public/assets/browse-D1eyAeVO.js"
  },
  "/assets/careers-1OiJOxrc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-37TDk8q+sSJ3n/7p6qFpXxg613A"',
    "mtime": "2026-12-01T20:32:28.981Z",
    "size": 74,
    "path": "../public/assets/careers-1OiJOxrc.js"
  },
  "/assets/contact-BbGFKER3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-3VfiU41LPCNiyigXyw7PuveNUBo"',
    "mtime": "2026-12-01T20:32:28.981Z",
    "size": 74,
    "path": "../public/assets/contact-BbGFKER3.js"
  },
  "/assets/cookie-policy-DrXIkXN5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a0-8UukJ9E8TFOjM6aI8en6LF7d6aw"',
    "mtime": "2026-12-01T20:32:28.994Z",
    "size": 160,
    "path": "../public/assets/cookie-policy-DrXIkXN5.js"
  },
  "/assets/EmptyState-Ds7btMnR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"15e-Ta/SDxTA9oW+BJBk+6tHIraDfFk"',
    "mtime": "2026-12-01T20:32:28.962Z",
    "size": 350,
    "path": "../public/assets/EmptyState-Ds7btMnR.js"
  },
  "/assets/hero-bg-CSrCFAMi.jpg": {
    "type": "image/jpeg",
    "etag": '"109bf-SSh+thw/uYnioFsn6XF0Mndinn8"',
    "mtime": "2026-12-01T20:32:28.930Z",
    "size": 68031,
    "path": "../public/assets/hero-bg-CSrCFAMi.jpg"
  },
  "/assets/identity-DMNCHWLo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1d5-CrTglTd/wYPsS/Q6ByqtIWi17vQ"',
    "mtime": "2026-12-01T20:32:28.952Z",
    "size": 469,
    "path": "../public/assets/identity-DMNCHWLo.js"
  },
  "/assets/index-BwFhRbIf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1f7-mchn68d1lm0SzDxRmE4kZL+smPU"',
    "mtime": "2026-12-01T20:32:28.940Z",
    "size": 503,
    "path": "../public/assets/index-BwFhRbIf.js"
  },
  "/assets/index-CSMiLVci.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"46f-T6rIarlrfqo4+lhaG+osSSEgK+A"',
    "mtime": "2026-12-01T20:32:28.992Z",
    "size": 1135,
    "path": "../public/assets/index-CSMiLVci.js"
  },
  "/assets/index-CWkwlfZI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3c4f-xHyhPF/IK7B5mg/Yz0qZVZ+z54M"',
    "mtime": "2026-12-01T20:32:28.932Z",
    "size": 15439,
    "path": "../public/assets/index-CWkwlfZI.js"
  },
  "/assets/index-DhSKEpN8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"eb5-sLiQn+Y2iqHUKmWO6uhdY1vpLXI"',
    "mtime": "2026-12-01T20:32:28.999Z",
    "size": 3765,
    "path": "../public/assets/index-DhSKEpN8.js"
  },
  "/assets/investor-BYHHi4zf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1da-mLiwRU4AXkHKNT266WSxCSfOszc"',
    "mtime": "2026-12-01T20:32:28.941Z",
    "size": 474,
    "path": "../public/assets/investor-BYHHi4zf.js"
  },
  "/assets/investor-dashboard-BQlU65qW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2ef-ti2laVqa2dZbqSI3DEB6plnlK9o"',
    "mtime": "2026-12-01T20:32:28.997Z",
    "size": 751,
    "path": "../public/assets/investor-dashboard-BQlU65qW.js"
  },
  "/assets/investor-eligibility-CIFL64l7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a7-U291KvKuaUbk+cmscZMXb+S64wg"',
    "mtime": "2026-12-01T20:32:28.996Z",
    "size": 167,
    "path": "../public/assets/investor-eligibility-CIFL64l7.js"
  },
  "/assets/issuance-8ptMsmIM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1c4-EKNL7nhuvTsaRoGCtbqw3trFPX0"',
    "mtime": "2026-12-01T20:32:28.941Z",
    "size": 452,
    "path": "../public/assets/issuance-8ptMsmIM.js"
  },
  "/assets/issuer-5jC884-A.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1cd-4fm9OJsDY0sNQEpDH8fGr43Q1RU"',
    "mtime": "2026-12-01T20:32:28.951Z",
    "size": 461,
    "path": "../public/assets/issuer-5jC884-A.js"
  },
  "/assets/leadership-Wb637GNW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-iMGNvbsKEs3bPm2DV6bCRxEb+9U"',
    "mtime": "2026-12-01T20:32:28.992Z",
    "size": 74,
    "path": "../public/assets/leadership-Wb637GNW.js"
  },
  "/assets/LegalDraftPage-BfK4pWDy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1a46-1MwoP29ZzIFIuioiHzPiBQwgaCc"',
    "mtime": "2026-12-01T20:32:28.997Z",
    "size": 6726,
    "path": "../public/assets/LegalDraftPage-BfK4pWDy.js"
  },
  "/assets/marketplace-BWMuITZ9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4a-2+BFKCfR4eoLFREt/23wRUmxJgU"',
    "mtime": "2026-12-01T20:32:28.998Z",
    "size": 74,
    "path": "../public/assets/marketplace-BWMuITZ9.js"
  },
  "/assets/notifications-XHNC_LK1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1c8-OpA9+JfB3H78lRYAqKlsZirNpJE"',
    "mtime": "2026-12-01T20:32:28.962Z",
    "size": 456,
    "path": "../public/assets/notifications-XHNC_LK1.js"
  },
  "/assets/portfolio-CrAQAy04.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"250-7u4KBdJmRA4hTtn/b0C3jr3xp1M"',
    "mtime": "2026-12-01T20:32:28.951Z",
    "size": 592,
    "path": "../public/assets/portfolio-CrAQAy04.js"
  },
  "/assets/privacy-DRySp5EY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9a-O6j0G73PgUgm0vdXjRvTY/PoZKI"',
    "mtime": "2026-12-01T20:32:28.996Z",
    "size": 154,
    "path": "../public/assets/privacy-DRySp5EY.js"
  },
  "/assets/product-roadmap-cIMuDeXM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c86-38Pf786BiCZqFpXJpZ6Sj04wkJE"',
    "mtime": "2026-12-01T20:32:29.009Z",
    "size": 3206,
    "path": "../public/assets/product-roadmap-cIMuDeXM.js"
  },
  "/assets/regulatory-BNDkbCuK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9d-qP8aezhbL3qvKOnB5sxIEeBgL7Q"',
    "mtime": "2026-12-01T20:32:28.996Z",
    "size": 157,
    "path": "../public/assets/regulatory-BNDkbCuK.js"
  },
  "/assets/risk-disclosure-Cd75FhMb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a2-gdT4lApQ1DBjJjQZtPjA4ZlVJYQ"',
    "mtime": "2026-12-01T20:32:28.996Z",
    "size": 162,
    "path": "../public/assets/risk-disclosure-Cd75FhMb.js"
  },
  "/assets/roadmap-BJyNGheo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8f5-ScU3v5hyQkJyTOMxEPf8yZTFudc"',
    "mtime": "2026-12-01T20:32:29.010Z",
    "size": 2293,
    "path": "../public/assets/roadmap-BJyNGheo.js"
  },
  "/assets/server-log-7RAkvPqu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a8c-kcrZnRQ6vtpx3+Q6l2RXSiq3o2c"',
    "mtime": "2026-12-01T20:32:28.940Z",
    "size": 2700,
    "path": "../public/assets/server-log-7RAkvPqu.js"
  },
  "/assets/settings-tMJADw4Y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1bf-/CdLkHvBgHZqov5qEIvV0C+yGg0"',
    "mtime": "2026-12-01T20:32:28.975Z",
    "size": 447,
    "path": "../public/assets/settings-tMJADw4Y.js"
  },
  "/assets/shield-8KQ-6cVN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"163-hDnHrWdUo74l/xRNUqJpi1YVpJA"',
    "mtime": "2026-12-01T20:32:28.940Z",
    "size": 355,
    "path": "../public/assets/shield-8KQ-6cVN.js"
  },
  "/assets/styles-CkeF497t.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"18c1f-Kekkp8EGA+VM5BjTI2Q9ijzNdz4"',
    "mtime": "2026-12-01T20:32:28.932Z",
    "size": 101407,
    "path": "../public/assets/styles-CkeF497t.css"
  },
  "/assets/technical-architecture-BRq0mPGz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"22c8-mAUT2sJ1HeypTHNGHpWKPTOH7ps"',
    "mtime": "2026-12-01T20:32:29.009Z",
    "size": 8904,
    "path": "../public/assets/technical-architecture-BRq0mPGz.js"
  },
  "/assets/terms-wxaiMXku.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"98-uT/wRgovGFAUlI0TOx+N1mn6vBI"',
    "mtime": "2026-12-01T20:32:28.997Z",
    "size": 152,
    "path": "../public/assets/terms-wxaiMXku.js"
  },
  "/assets/tokenization-BpH0N8RO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"20e-Dz/L1sJ6yBBurlpCh+0Udysnj9c"',
    "mtime": "2026-12-01T20:32:28.998Z",
    "size": 526,
    "path": "../public/assets/tokenization-BpH0N8RO.js"
  },
  "/assets/transactions-DiUb-myC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"24a-HPitmCc0Xg5di4okgNbeNg68rOY"',
    "mtime": "2026-12-01T20:32:28.955Z",
    "size": 586,
    "path": "../public/assets/transactions-DiUb-myC.js"
  },
  "/assets/wallet-BHvkfq_y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"282-nKCCoWDNtTRg7cl42+7KdBFos9A"',
    "mtime": "2026-12-01T20:32:28.975Z",
    "size": 642,
    "path": "../public/assets/wallet-BHvkfq_y.js"
  },
  "/assets/_assetId-UCz5vwMY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"f68-Bh2sycmGkMFXzzg4o/rnkuO3E2E"',
    "mtime": "2026-12-01T20:32:29.025Z",
    "size": 3944,
    "path": "../public/assets/_assetId-UCz5vwMY.js"
  },
  "/assets/_jobSlug-BgVwwL4C.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"aaa-caU32La/F3VHvYvsEGehhTZTjgk"',
    "mtime": "2026-12-01T20:32:29.029Z",
    "size": 2730,
    "path": "../public/assets/_jobSlug-BgVwwL4C.js"
  },
  "/assets/art/abstract-1.jpg": {
    "type": "image/jpeg",
    "etag": '"2ac0-Jf44TzavyTkvgAtwTrRxElDbR9Q"',
    "mtime": "2026-05-05T19:35:54.552Z",
    "size": 10944,
    "path": "../public/assets/art/abstract-1.jpg"
  },
  "/assets/collectibles/baseball-cards.png": {
    "type": "image/png",
    "etag": '"30ba2-rnkRmm5gjCvvK3iRqRAn9GtCXX0"',
    "mtime": "2025-05-20T23:31:16.705Z",
    "size": 199586,
    "path": "../public/assets/collectibles/baseball-cards.png"
  },
  "/assets/jewelry/diamond-ring-1.jpg": {
    "type": "image/jpeg",
    "etag": '"2a3b-gboTWg7JYgXhpIPbJn4Kfsc/fHA"',
    "mtime": "2025-05-11T09:26:21.000Z",
    "size": 10811,
    "path": "../public/assets/jewelry/diamond-ring-1.jpg"
  },
  "/assets/jewelry/tiara-1.jpg": {
    "type": "image/jpeg",
    "etag": '"2f67e-EaH2I5jZ3besYGPQh4oFeyReUtU"',
    "mtime": "2025-05-11T09:26:21.000Z",
    "size": 194174,
    "path": "../public/assets/jewelry/tiara-1.jpg"
  },
  "/assets/hosted/pexels-1457983.jpeg": {
    "type": "image/jpeg",
    "etag": '"3e298-cnZrGn1p8jc/XVFJkcCOtQd5rrg"',
    "mtime": "2026-11-16T19:29:52.932Z",
    "size": 254616,
    "path": "../public/assets/hosted/pexels-1457983.jpeg"
  },
  "/logo.png": {
    "type": "image/png",
    "etag": '"f83fe-bTFZkpGKwvJDHDm+Q062R8Pg2rM"',
    "mtime": "2026-06-05T04:52:07.815Z",
    "size": 1016830,
    "path": "../public/logo.png"
  },
  "/assets/index-CsKqiqdx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"94261-iHJhYlvZ5BX63NF/eOST7YCcIBM"',
    "mtime": "2026-12-01T20:32:29.014Z",
    "size": 606817,
    "path": "../public/assets/index-CsKqiqdx.js"
  },
  "/assets/jewelry/sapphire-necklace.jpg": {
    "type": "image/jpeg",
    "etag": '"f524c-6OYD3YNKjX2PSp9dNN6vk+mrGE4"',
    "mtime": "2025-05-11T09:26:21.000Z",
    "size": 1004108,
    "path": "../public/assets/jewelry/sapphire-necklace.jpg"
  },
  "/assets/hosted/pexels-190819.jpeg": {
    "type": "image/jpeg",
    "etag": '"9c2c7-wGS5adiu0ZJoMbVDXdpLCQ9vBOI"',
    "mtime": "2026-11-16T19:29:52.957Z",
    "size": 639687,
    "path": "../public/assets/hosted/pexels-190819.jpeg"
  },
  "/assets/hosted/pexels-3136673.jpeg": {
    "type": "image/jpeg",
    "etag": '"dcdba-84KupMqTJsR20Mlhzc4uGmPgXhU"',
    "mtime": "2026-11-16T19:29:54.286Z",
    "size": 904634,
    "path": "../public/assets/hosted/pexels-3136673.jpeg"
  },
  "/assets/hosted/pexels-46274.jpeg": {
    "type": "image/jpeg",
    "etag": '"e535b-plqbSJFkaEY+84jgXgRSlG1Xf9I"',
    "mtime": "2026-11-16T19:29:54.207Z",
    "size": 938843,
    "path": "../public/assets/hosted/pexels-46274.jpeg"
  },
  "/assets/real-estate/penthouse-1.jpg.svg": {
    "type": "image/svg+xml",
    "etag": '"10b-CaNNs9oR6ayanbKRH2nUMxcBRMQ"',
    "mtime": "2026-05-05T19:35:54.562Z",
    "size": 267,
    "path": "../public/assets/real-estate/penthouse-1.jpg.svg"
  },
  "/assets/hosted/pexels-9978722.jpeg": {
    "type": "image/jpeg",
    "etag": '"c9475-eJFUKnU6aEM0z6h/aLFVcjiLQcw"',
    "mtime": "2026-11-16T19:29:54.175Z",
    "size": 824437,
    "path": "../public/assets/hosted/pexels-9978722.jpeg"
  },
  "/assets/hosted/pexels-1191531.jpeg": {
    "type": "image/jpeg",
    "etag": '"12f382-u0kcIlO7g+OhboZlKdryp+xbJHM"',
    "mtime": "2026-11-16T19:29:52.914Z",
    "size": 1241986,
    "path": "../public/assets/hosted/pexels-1191531.jpeg"
  },
  "/assets/hosted/pexels-1454171.jpeg": {
    "type": "image/jpeg",
    "etag": '"10eac8-rzyAabErPqAuaKxgR/3AtJJpu+U"',
    "mtime": "2026-11-16T19:29:53.085Z",
    "size": 1108680,
    "path": "../public/assets/hosted/pexels-1454171.jpeg"
  },
  "/assets/hosted/pexels-1661950.jpeg": {
    "type": "image/jpeg",
    "etag": '"10cecb-AlUdAXlgP5KHSj3Wz30ZzJEGDOc"',
    "mtime": "2026-11-16T19:29:53.151Z",
    "size": 1101515,
    "path": "../public/assets/hosted/pexels-1661950.jpeg"
  },
  "/assets/real-estate/villa-1.jpg.svg": {
    "type": "image/svg+xml",
    "etag": '"2aa-0n3Vv3Qxmq0fFybG17lidMdYHVE"',
    "mtime": "2026-05-05T19:35:54.563Z",
    "size": 682,
    "path": "../public/assets/real-estate/villa-1.jpg.svg"
  },
  "/assets/hosted/pexels-32870.jpg": {
    "type": "image/jpeg",
    "etag": '"12d887-XXju+oovaPaPcQU6aYYMPPHBE6w"',
    "mtime": "2026-11-16T19:29:52.755Z",
    "size": 1235079,
    "path": "../public/assets/hosted/pexels-32870.jpg"
  },
  "/assets/real-estate/vineyard-1.jpg.svg": {
    "type": "image/svg+xml",
    "etag": '"10a-m8p0wmj/we+05LVi0R6KIXnnGg4"',
    "mtime": "2026-05-05T19:35:54.563Z",
    "size": 266,
    "path": "../public/assets/real-estate/vineyard-1.jpg.svg"
  },
  "/assets/watches/rolex-daytona.jpg": {
    "type": "image/jpeg",
    "etag": '"33744-z9+I+Ad6mm1CdnWGPU/EY43qOjQ"',
    "mtime": "2025-05-11T09:26:21.000Z",
    "size": 210756,
    "path": "../public/assets/watches/rolex-daytona.jpg"
  },
  "/assets/hosted/pexels-614810.jpeg": {
    "type": "image/jpeg",
    "etag": '"140075-VQYOX+AsbP8bnLJsFbSA9sEY/3Q"',
    "mtime": "2026-11-16T19:29:53.180Z",
    "size": 1310837,
    "path": "../public/assets/hosted/pexels-614810.jpeg"
  },
  "/assets/hosted/unsplash-1438761681033-6461ffad8d80.jpg": {
    "type": "image/jpeg",
    "etag": '"131b4e-kIBiy2xM79Ac692vRBBeMc3YFw8"',
    "mtime": "2026-11-16T19:29:53.647Z",
    "size": 1252174,
    "path": "../public/assets/hosted/unsplash-1438761681033-6461ffad8d80.jpg"
  },
  "/assets/hosted/pexels-1222271.jpeg": {
    "type": "image/jpeg",
    "etag": '"18c9af-MhHxdBL16lJ8jW72Q2DsLoNVd3I"',
    "mtime": "2026-11-16T19:29:53.309Z",
    "size": 1624495,
    "path": "../public/assets/hosted/pexels-1222271.jpeg"
  },
  "/assets/hosted/pexels-1396122.jpeg": {
    "type": "image/jpeg",
    "etag": '"1ef704-Gd3JO+231pDYKuMFz4kApjY3zYQ"',
    "mtime": "2026-11-16T19:29:53.121Z",
    "size": 2029316,
    "path": "../public/assets/hosted/pexels-1396122.jpeg"
  },
  "/assets/hosted/pexels-774909.jpeg": {
    "type": "image/jpeg",
    "etag": '"18d0bb-HJiiby9USSwReDTh0xY58oTrj54"',
    "mtime": "2026-11-16T19:29:53.275Z",
    "size": 1626299,
    "path": "../public/assets/hosted/pexels-774909.jpeg"
  },
  "/assets/hosted/pexels-91227.jpeg": {
    "type": "image/jpeg",
    "etag": '"1a459c-XSaLXDvT8p11hi1GeniIcVGYOm8"',
    "mtime": "2026-11-16T19:29:53.348Z",
    "size": 1721756,
    "path": "../public/assets/hosted/pexels-91227.jpeg"
  },
  "/assets/hosted/unsplash-1494790108377-be9c29b29330.jpg": {
    "type": "image/jpeg",
    "etag": '"1a3203-5P0eN6qtSxQg8Lrk6rw2GR9e7eI"',
    "mtime": "2026-11-16T19:29:53.912Z",
    "size": 1716739,
    "path": "../public/assets/hosted/unsplash-1494790108377-be9c29b29330.jpg"
  },
  "/assets/hosted/pexels-20967.jpg": {
    "type": "image/jpeg",
    "etag": '"204f21-vpnPpzfb5g8AnnsS+ryTPfFw0q4"',
    "mtime": "2026-11-16T19:29:54.254Z",
    "size": 2117409,
    "path": "../public/assets/hosted/pexels-20967.jpg"
  },
  "/assets/hosted/unsplash-1472099645785-5658abf4ff4e.jpg": {
    "type": "image/jpeg",
    "etag": '"20aae5-QWeUt/RPku1OlLPG9AHpwpQ3Guw"',
    "mtime": "2026-11-16T19:29:53.578Z",
    "size": 2140901,
    "path": "../public/assets/hosted/unsplash-1472099645785-5658abf4ff4e.jpg"
  },
  "/assets/hosted/pexels-1585325.jpeg": {
    "type": "image/jpeg",
    "etag": '"2f7805-tnVpTjLCnkAsqa9571UYA8EOdrg"',
    "mtime": "2026-11-16T19:29:53.045Z",
    "size": 3110917,
    "path": "../public/assets/hosted/pexels-1585325.jpeg"
  },
  "/assets/hosted/pexels-220453.jpeg": {
    "type": "image/jpeg",
    "etag": '"28d8b1-0WpEEz19NeirVOsaJmaYQYUMpbw"',
    "mtime": "2026-11-16T19:29:53.232Z",
    "size": 2676913,
    "path": "../public/assets/hosted/pexels-220453.jpeg"
  },
  "/assets/hosted/unsplash-1487412720507-e7ab37603c6f.jpg": {
    "type": "image/jpeg",
    "etag": '"2b839f-1qOlVnV2OGWz5QUAwfV5EkSHxNc"',
    "mtime": "2026-11-16T19:29:54.149Z",
    "size": 2851743,
    "path": "../public/assets/hosted/unsplash-1487412720507-e7ab37603c6f.jpg"
  },
  "/assets/hosted/pexels-1239291.jpeg": {
    "type": "image/jpeg",
    "etag": '"362810-NFeEgHU7xHGZ+JwnAh/PUpvvO0I"',
    "mtime": "2026-11-16T19:29:53.407Z",
    "size": 3549200,
    "path": "../public/assets/hosted/pexels-1239291.jpeg"
  },
  "/assets/hosted/unsplash-1507003211169-0a1dd7228f2d.jpg": {
    "type": "image/jpeg",
    "etag": '"23f4be-LsJGvkbYbF1y4ifkFrjeNfRfzYM"',
    "mtime": "2026-11-16T19:29:54.021Z",
    "size": 2356414,
    "path": "../public/assets/hosted/unsplash-1507003211169-0a1dd7228f2d.jpg"
  },
  "/assets/hosted/pexels-442116.jpeg": {
    "type": "image/jpeg",
    "etag": '"51d971-h4WPiMK4kKEw6lourRI0eL9VB84"',
    "mtime": "2026-11-16T19:29:52.874Z",
    "size": 5364081,
    "path": "../public/assets/hosted/pexels-442116.jpeg"
  },
  "/assets/hosted/unsplash-1500648767791-00dcc994a43e.jpg": {
    "type": "image/jpeg",
    "etag": '"402674-iABb6ejla3A5ZzE4zgxiPqBaYHI"',
    "mtime": "2026-11-16T19:29:53.813Z",
    "size": 4204148,
    "path": "../public/assets/hosted/unsplash-1500648767791-00dcc994a43e.jpg"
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
const _lazy_TH0yP8 = defineLazyEventHandler(() => import("./_routes/server_log.mjs"));
const _lazy_dn2c_a = defineLazyEventHandler(() => import("./_id_.get3.mjs"));
const _lazy__oxKm_ = defineLazyEventHandler(() => import("./_routes/server_log/login.mjs"));
const _lazy_DCwIYB = defineLazyEventHandler(() => import("./_routes/sitemap.xml.mjs"));
const _lazy_FWZWAD = defineLazyEventHandler(() => import("./_routes/sync.mjs"));
const _lazy_U8TL8_ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const $0 = { route: "/getkey", method: "post", handler: _lazy_jevnuy }, $1 = { route: "/health", method: "get", handler: _lazy_8vgT7Y }, $2 = { route: "/records/assets", method: "get", handler: _lazy_Sxc_45 }, $3 = { route: "/records/assets", method: "post", handler: _lazy_PI7eDW }, $4 = { route: "/records/users", method: "get", handler: _lazy_Bsf3mC }, $5 = { route: "/records/users", method: "post", handler: _lazy_6qdZ_x }, $6 = { route: "/server-log", method: "get", handler: _lazy_TH0yP8 }, $7 = { route: "/server-log/login", method: "post", handler: _lazy__oxKm_ }, $8 = { route: "/sitemap.xml", method: "get", handler: _lazy_DCwIYB }, $9 = { route: "/sync", method: "post", handler: _lazy_FWZWAD }, $10 = { route: "/records/assets/:id", method: "get", handler: _lazy_ppJRZE }, $11 = { route: "/records/assets/:id", method: "patch", handler: _lazy_rwQOS9 }, $12 = { route: "/records/users/:id", method: "get", handler: _lazy_P3MNtM }, $13 = { route: "/records/users/:id", method: "patch", handler: _lazy_96AcaF }, $14 = { route: "/server-log/:id", method: "get", handler: _lazy_dn2c_a }, $15 = { route: "/**", handler: _lazy_U8TL8_ };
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
    } else if (p === "/server-log") {
      if (m === "GET") return { data: $6 };
    } else if (p === "/server-log/login") {
      if (m === "POST") return { data: $7 };
    } else if (p === "/sitemap.xml") {
      if (m === "GET") return { data: $8 };
    } else if (p === "/sync") {
      if (m === "POST") return { data: $9 };
    }
    let s = p.split("/"), l = s.length;
    if (l > 1) {
      if (s[1] === "records") {
        if (l > 2) {
          if (s[2] === "assets") {
            if (l === 4 || l === 3) {
              if (m === "GET") {
                if (l > 3) return { data: $10, params: { "id": s[3] } };
              }
              if (m === "PATCH") {
                if (l > 3) return { data: $11, params: { "id": s[3] } };
              }
            }
          } else if (s[2] === "users") {
            if (l === 4 || l === 3) {
              if (m === "GET") {
                if (l > 3) return { data: $12, params: { "id": s[3] } };
              }
              if (m === "PATCH") {
                if (l > 3) return { data: $13, params: { "id": s[3] } };
              }
            }
          }
        }
      } else if (s[1] === "server-log") {
        if (l === 3 || l === 2) {
          if (m === "GET") {
            if (l > 2) return { data: $14, params: { "id": s[2] } };
          }
        }
      }
    }
    return { data: $15, params: { "_": s.slice(1).join("/") } };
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
