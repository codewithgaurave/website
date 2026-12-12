/**
 * Centralized API Configuration for ZomoCook Website
 * Automatically switches between local dev and live production backend (https://api.zomocook.in)
 */

export const getApiBaseUrl = (): string => {
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001').replace(/\/+$/, '');
    }
    // Use same-origin Next.js rewrite proxy in production so zomocook.com never hits CORS blocks
    return '/backend-api';
  }

  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, '');
  }

  // Default production backend
  return 'https://api.zomocook.in';
};

export default getApiBaseUrl;
