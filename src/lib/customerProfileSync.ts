import { ALL_INDIAN_STATES, INDIA_STATES_AND_DISTRICTS } from './indiaData';

export interface SavedCustomerProfile {
  name?: string;
  email?: string;
  state?: string;
  city?: string;
  address?: string;
  outletName?: string;
}

const isPlaceholderName = (val: string): boolean => {
  const s = val.trim().toLowerCase();
  return !s || s === 'enter full name' || s.startsWith('user_');
};

export function extractStateCityFromAddress(address: string): { state?: string; city?: string } {
  const addrLower = String(address || '').toLowerCase();
  if (!addrLower) return {};

  let matchedState: string | undefined;
  for (const st of ALL_INDIAN_STATES) {
    if (addrLower.includes(st.toLowerCase())) {
      matchedState = st;
      break;
    }
  }

  let matchedCity: string | undefined;
  if (matchedState) {
    const districts = INDIA_STATES_AND_DISTRICTS[matchedState] || [];
    matchedCity = districts.find((c) => addrLower.includes(c.toLowerCase()));
  } else {
    for (const st of ALL_INDIAN_STATES) {
      const districts = INDIA_STATES_AND_DISTRICTS[st] || [];
      const found = districts.find((c) => addrLower.includes(c.toLowerCase()));
      if (found) {
        matchedState = st;
        matchedCity = found;
        break;
      }
    }
  }

  return { state: matchedState, city: matchedCity };
}

export function saveCustomerProfileLocal(phone: string, profile: SavedCustomerProfile): void {
  if (typeof window === 'undefined') return;
  const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
  if (!cleanPhone) return;
  try {
    const existingRaw = localStorage.getItem(`zomocook_profile_${cleanPhone}`);
    const existing: SavedCustomerProfile = existingRaw ? JSON.parse(existingRaw) : {};
    const merged: SavedCustomerProfile = {
      name: !isPlaceholderName(profile.name || '') ? profile.name?.trim() : existing.name,
      email: profile.email?.trim() || existing.email,
      state: profile.state?.trim() || existing.state,
      city: profile.city?.trim() || existing.city,
      address: profile.address?.trim() || existing.address,
      outletName: profile.outletName?.trim() || existing.outletName,
    };
    localStorage.setItem(`zomocook_profile_${cleanPhone}`, JSON.stringify(merged));
    localStorage.setItem('zomocook_last_profile', JSON.stringify({ phone: cleanPhone, ...merged }));
  } catch {
    // ignore storage errors
  }
}

export async function fetchSavedCustomerProfile(
  apiBase: string,
  phone: string,
  token?: string,
  fallbackUser?: any
): Promise<SavedCustomerProfile> {
  const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
  let localData: SavedCustomerProfile = {};
  if (typeof window !== 'undefined' && cleanPhone) {
    try {
      const raw = localStorage.getItem(`zomocook_profile_${cleanPhone}`);
      if (raw) localData = JSON.parse(raw);
    } catch {
      // ignore
    }
  }

  let remoteUser: any = fallbackUser || null;
  if (token) {
    try {
      const res = await fetch(`${apiBase}/api/users/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (json?.success && json?.user) {
        remoteUser = json.user;
      }
    } catch {
      // fallback to verify-otp user object + localStorage
    }
  }

  const rawName = String(remoteUser?.name || '');
  const resolvedName = !isPlaceholderName(rawName) ? rawName.trim() : localData.name || '';
  const resolvedEmail = String(remoteUser?.email || '').trim() || localData.email || '';
  const resolvedAddress = String(remoteUser?.address || '').trim() || localData.address || '';
  const rawOutlet = String(remoteUser?.outletName || '').trim();
  const resolvedOutlet =
    rawOutlet && rawOutlet !== 'Home / Residence' ? rawOutlet : localData.outletName || '';

  const parsedLoc = extractStateCityFromAddress(resolvedAddress);
  const resolvedState =
    String(remoteUser?.state || '').trim() || localData.state || parsedLoc.state || '';
  const resolvedCity =
    String(remoteUser?.city || '').trim() || localData.city || parsedLoc.city || '';

  const result: SavedCustomerProfile = {
    name: resolvedName,
    email: resolvedEmail,
    state: resolvedState,
    city: resolvedCity,
    address: resolvedAddress,
    outletName: resolvedOutlet,
  };

  if (cleanPhone) {
    saveCustomerProfileLocal(cleanPhone, result);
  }

  return result;
}
