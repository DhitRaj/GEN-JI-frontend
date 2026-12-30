export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://gen-ji-backend.onrender.com'
).replace(/\/$/, '');

export function extractApiError(error: unknown, fallback = 'Request failed. Please try again.'): string {
  if (typeof error === 'object' && error !== null && 'response' in error) {
    const resp = (error as { response?: { data?: { error?: string; message?: string } } }).response;
    if (resp?.data?.error) return resp.data.error;
    if (resp?.data?.message) return resp.data.message;
  }
  return fallback;
}
