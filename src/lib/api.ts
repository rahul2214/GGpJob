export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  'https://jobsdart-api-402873801418.asia-south1.run.app'
).replace(/\/+$/, '');

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return path.startsWith('/') ? `${API_BASE_URL}${path}` : `${API_BASE_URL}/${path}`;
}

const REFERENCE_CACHE_PREFIXES = [
  '/api/job-types',
  '/api/workplace-types',
  '/api/skills',
  '/api/benefits',
  '/api/geo',
  '/api/currencies',
  '/api/experience-levels',
  '/api/notice-periods',
  '/api/visa-requirements',
  '/api/company-sizes',
  '/api/screening-question-types',
];

const REFERENCE_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

function isCacheableReferencePath(pathname: string): boolean {
  return REFERENCE_CACHE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

if (typeof window !== 'undefined') {
  const w = window as typeof window & { __jobsdartFetchPatched?: boolean };
  if (!w.__jobsdartFetchPatched) {
    w.__jobsdartFetchPatched = true;
    const originalFetch = window.fetch.bind(window);
    const refCache = new Map<string, { response: Response; expiresAt: number }>();

    const fetchWithRefCache = async (
      targetUrl: string,
      pathname: string,
      init?: RequestInit
    ): Promise<Response> => {
      const method = (init?.method || 'GET').toUpperCase();
      if (method === 'GET' && isCacheableReferencePath(pathname)) {
        const cached = refCache.get(targetUrl);
        if (cached && cached.expiresAt > Date.now()) {
          return cached.response.clone();
        }
        const res = await originalFetch(targetUrl, init);
        if (res.ok) {
          refCache.set(targetUrl, {
            response: res.clone(),
            expiresAt: Date.now() + REFERENCE_CACHE_TTL_MS,
          });
        }
        return res;
      }
      return originalFetch(targetUrl, init);
    };

    window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
      if (typeof input === 'string' && input.startsWith('/api/')) {
        const pathname = input.split('?')[0];
        return fetchWithRefCache(`${API_BASE_URL}${input}`, pathname, init);
      }
      if (input instanceof URL && input.origin === window.location.origin && input.pathname.startsWith('/api/')) {
        return fetchWithRefCache(`${API_BASE_URL}${input.pathname}${input.search}`, input.pathname, init);
      }
      if (typeof Request !== 'undefined' && input instanceof Request) {
        try {
          const parsed = new URL(input.url);
          if (parsed.origin === window.location.origin && parsed.pathname.startsWith('/api/')) {
            return originalFetch(new Request(`${API_BASE_URL}${parsed.pathname}${parsed.search}`, input), init);
          }
        } catch {
          // Fall through to original fetch
        }
      }
      return originalFetch(input, init);
    };
  }
}
