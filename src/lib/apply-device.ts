const MOBILE_UA =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Windows Phone|Mobile|Tablet/i;

export function isMobileApplyClient(userAgent: string, mobileHint = "") {
  const hint = String(mobileHint || "").trim();
  if (hint === "?1" || hint === "1" || /^true$/i.test(hint)) return true;
  return MOBILE_UA.test(String(userAgent || ""));
}

export function isPcApplyClient(userAgent: string, mobileHint = "") {
  return !isMobileApplyClient(userAgent, mobileHint);
}

export function isPcApplyBrowser() {
  if (typeof navigator === "undefined") return true;
  const ua = navigator.userAgent || "";
  const uaData = (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData;
  if (uaData?.mobile) return false;
  if (isMobileApplyClient(ua)) return false;
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return false;
  return true;
}
