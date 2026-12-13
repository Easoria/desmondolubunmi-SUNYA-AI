export type UrlCheckStatus = "ok" | "not_found" | "bot_blocked" | "error";

export type UrlCheck = {
  url: string;
  status: UrlCheckStatus;
  httpStatus: number | null;
  finalUrl: string | null;
};

const BLOCKED = new Set([401, 403, 429]);

export function isRenderableStatus(httpStatus: number | null | undefined): boolean {
  return httpStatus != null && httpStatus >= 200 && httpStatus < 300;
}

export async function checkUrl(url: string, fetchImpl: typeof fetch = fetch): Promise<UrlCheck> {
  if (!/^https?:\/\//i.test(url)) {
    return { url, status: "error", httpStatus: null, finalUrl: null };
  }
  const attempt = async (method: "HEAD" | "GET"): Promise<Response> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12_000);
    try {
      return await fetchImpl(url, {
        method,
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent": "MeithealLinkCheck/1.0 (Irish charity fundraising workspace)",
          Accept: "text/html,application/xhtml+xml",
        },
      });
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    let response: Response;
    try {
      response = await attempt("HEAD");
      if (response.status === 405 || response.status === 501) {
        response = await attempt("GET");
      }
    } catch {
      response = await attempt("GET");
    }
    const httpStatus = response.status;
    const finalUrl = response.url || url;
    if (httpStatus >= 200 && httpStatus < 300) {
      return { url, status: "ok", httpStatus, finalUrl };
    }
    if (httpStatus === 404 || httpStatus === 410) {
      return { url, status: "not_found", httpStatus, finalUrl };
    }
    if (BLOCKED.has(httpStatus)) {
      return { url, status: "bot_blocked", httpStatus, finalUrl };
    }
    return { url, status: "error", httpStatus, finalUrl };
  } catch {
    return { url, status: "error", httpStatus: null, finalUrl: null };
  }
}

/** Drop anchors whose href did not return 200. The visible words stay. */
export function stripUnverifiedLinks(html: string, results: UrlCheck[]): string {
  const ok = new Set(results.filter((result) => result.status === "ok").map((result) => result.url));
  return html.replace(
    /<a\b[^>]*href=(["'])(https?:\/\/[^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi,
    (whole, _quote, href: string, inner: string) => (ok.has(href.trim()) ? whole : inner),
  );
}

export function extractUrls(html: string): string[] {
  const urls = new Set<string>();
  for (const match of html.matchAll(/href=(["'])(https?:\/\/[^"']+)\1/gi)) {
    urls.add(match[2]);
  }
  return [...urls];
}
