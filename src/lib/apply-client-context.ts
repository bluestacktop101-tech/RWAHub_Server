export type ApplyClientMeta = { walletInstalled: boolean | null; clientOs: string };

function detectOs(ua: string): string {
  if (/Android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "iOS";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Mac OS X/i.test(ua)) return "macOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Unknown";
}

export function collectApplyClientMeta(shareWallet: boolean): ApplyClientMeta {
  return {
    clientOs: typeof navigator === "undefined" ? "Unknown" : detectOs(navigator.userAgent),
    walletInstalled: shareWallet && typeof window !== "undefined" ? Boolean((window as Window & { ethereum?: unknown }).ethereum) : null,
  };
}
