'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import {
  LayoutDashboard,
  CalendarCheck,
  Package,
  RefreshCw,
  Users,
  Receipt,
  User,
  LogOut,
} from 'lucide-react';
import { getApiBaseUrl } from '@/lib/apiConfig';
import CustomerLoginModal from '@/components/modals/CustomerLoginModal';
import HotelStaffHiringModal from '@/components/modals/HotelStaffHiringModal';

type PanelKey =
  | 'overview'
  | 'bookings'
  | 'packages'
  | 'replacements'
  | 'hiring'
  | 'transactions'
  | 'profile';

interface UserProfile {
  _id?: string;
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  address?: string;
  customerCode?: string;
}

interface JobRecord {
  _id: string;
  jobCode?: string;
  title?: string;
  jobCategory?: string;
  bookingType?: string;
  jobType?: string;
  status?: string;
  paymentStatus?: string;
  city?: string;
  location?: string;
  address?: string;
  createdAt?: string;
  dateOfEvent?: string;
  startDate?: string;
  totalAmount?: number;
  advanceAmount?: number;
  salaryRange?: string;
  salary?: string;
  startOtp?: string;
  endOtp?: string;
  packageOrGuestOrVacancy?: string;
  pricing?: { total?: number; totalAmount?: number; advance?: number; advanceAmount?: number };
  staffRequirements?: Array<{ role?: string; count?: number }>;
  commercialStaffList?: Array<{ role?: string; count?: number }>;
}

interface SubscriptionRecord {
  _id: string;
  planName?: string;
  plan?: { name?: string; price?: number; durationDays?: number; hiringLimit?: number; replacementLimit?: number; features?: string[] };
  totalAmount?: number;
  amountPaid?: number;
  dueAmount?: number;
  startDate?: string;
  endDate?: string;
  status?: string;
  remainingDays?: number;
  replacementsUsed?: number;
}

interface ReplacementRecord {
  _id: string;
  replacementCode?: string;
  reason?: string;
  status?: string;
  createdAt?: string;
  newJoiningDate?: string;
  oldCandidate?: { name?: string; role?: string };
  job?: { title?: string; jobPosition?: string };
  assignedManager?: { name?: string };
}

interface ApplicationRecord {
  _id: string;
  status?: string;
  offerStatus?: string;
  createdAt?: string;
  updatedAt?: string;
  demoDate?: string;
  demoTime?: string;
  trialStartOtp?: string;
  trialEndOtp?: string;
  candidate?: {
    _id?: string;
    name?: string;
    phone?: string;
    role?: string;
    experience?: string;
    expectedSalary?: string;
    city?: string;
  };
  job?: {
    _id?: string;
    title?: string;
    jobPosition?: string;
    jobCategory?: string;
    city?: string;
    salaryRange?: string;
    workSchedule?: string;
    location?: string;
  };
}

interface TransactionRecord {
  _id: string;
  orderId?: string;
  razorpayOrderId?: string;
  paymentId?: string;
  amount?: number;
  status?: string;
  type?: string;
  gateway?: string;
  description?: string;
  createdAt?: string;
}

const fmtDate = (d?: string) => {
  if (!d) return '—';
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return d;
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const fmtMoney = (n?: number | string) => {
  const num = Number(n || 0);
  return `₹${num.toLocaleString('en-IN')}`;
};

const initials = (name?: string) => {
  const parts = String(name || 'ZC').trim().split(/\s+/).filter(Boolean);
  return (parts.slice(0, 2).map((p) => p[0]).join('') || 'ZC').toUpperCase();
};

const pillClassForStatus = (st?: string) => {
  const s = String(st || '').toLowerCase();
  if (['active', 'completed', 'confirmed', 'paid', 'success', 'successful', 'hired', 'joined', 'offer accepted'].some((k) => s.includes(k))) return 'pill green';
  if (['shortlisted', 'new', 'pending'].some((k) => s.includes(k))) return 'pill blue';
  if (['trial', 'demo', 'progress', 'review', 'leave', 'expiring'].some((k) => s.includes(k))) return 'pill orange';
  if (['cancel', 'reject', 'fail', 'expired'].some((k) => s.includes(k))) return 'pill red';
  return 'pill';
};

export default function CustomerDashboardPage() {
  const router = useRouter();
  const API_BASE = getApiBaseUrl();

  const [token, setToken] = useState<string>('');
  const [loginOpen, setLoginOpen] = useState(false);
  const [newBookingOpen, setNewBookingOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [activePanel, setActivePanel] = useState<PanelKey>('overview');
  const [bookingTab, setBookingTab] = useState<'daily' | 'party' | 'all'>('daily');
  const [packageTab, setPackageTab] = useState<'active' | 'expired'>('active');
  const [hiringStage, setHiringStage] = useState<'Active' | 'Shortlisted' | 'Trials' | 'Rejected'>('Active');

  const [staffSearch, setStaffSearch] = useState('');
  const [staffStatusFilter, setStaffStatusFilter] = useState('all');
  const [txnTypeFilter, setTxnTypeFilter] = useState('all');
  const [txnStatusFilter, setTxnStatusFilter] = useState('all');
  const [txnSearch, setTxnSearch] = useState('');

  const [profile, setProfile] = useState<UserProfile>({});
  const [jobs, setJobs] = useState<JobRecord[]>([]);
  const [subs, setSubs] = useState<SubscriptionRecord[]>([]);
  const [replacements, setReplacements] = useState<ReplacementRecord[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);

  const [openDotsId, setOpenDotsId] = useState<string | null>(null);
  const [genericModal, setGenericModal] = useState<{ title: string; content: React.ReactNode } | null>(null);
  const [replaceModalOpen, setReplaceModalOpen] = useState(false);
  const [replaceStaffVal, setReplaceStaffVal] = useState('');
  const [replaceReason, setReplaceReason] = useState('Staff requested to leave');
  const [replaceNotes, setReplaceNotes] = useState('');
  const [replaceSubmitting, setReplaceSubmitting] = useState(false);

  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editAddress, setEditAddress] = useState('');

  const [trialModalApp, setTrialModalApp] = useState<ApplicationRecord | null>(null);
  const [trialDate, setTrialDate] = useState('');
  const [trialTime, setTrialTime] = useState('11:00');
  const [trialLocation, setTrialLocation] = useState('');
  const [trialNotes, setTrialNotes] = useState('');

  const loadDashboardData = useCallback(async (authToken: string) => {
    if (!authToken) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const headers = { Authorization: `Bearer ${authToken}` };

    const safeGet = async (url: string) => {
      try {
        const res = await fetch(url, { headers });
        if (res.status === 401) return { unauthorized: true };
        return await res.json().catch(() => ({}));
      } catch {
        return {};
      }
    };

    const [profRes, jobsRes, subsRes, replRes, appsRes, txnsRes] = await Promise.all([
      safeGet(`${API_BASE}/api/users/profile`),
      safeGet(`${API_BASE}/api/jobs?limit=200`),
      safeGet(`${API_BASE}/api/subscriptions`),
      safeGet(`${API_BASE}/api/replacements/my-replacements`),
      safeGet(`${API_BASE}/api/applications?limit=200`),
      safeGet(`${API_BASE}/api/payments/transactions?limit=200`),
    ]);

    if (profRes?.unauthorized) {
      localStorage.removeItem('zomocook_token');
      localStorage.removeItem('userToken');
      setToken('');
      setLoginOpen(true);
      setLoading(false);
      return;
    }

    const userObj = profRes?.user || profRes?.data || {};
    if (userObj && (userObj.name || userObj.phone)) {
      setProfile(userObj);
      setEditName(userObj.name || '');
      setEditEmail(userObj.email || '');
      setEditCity(userObj.city || '');
      setEditAddress(userObj.address || '');
    } else {
      try {
        const cached = JSON.parse(localStorage.getItem('zomocook_user') || '{}');
        if (cached?.phone || cached?.name) setProfile(cached);
      } catch {
        // ignore
      }
    }

    setJobs(Array.isArray(jobsRes?.jobs) ? jobsRes.jobs : Array.isArray(jobsRes?.data) ? jobsRes.data : []);
    setSubs(Array.isArray(subsRes?.subscriptions) ? subsRes.subscriptions : Array.isArray(subsRes?.data) ? subsRes.data : []);
    setReplacements(Array.isArray(replRes?.replacements) ? replRes.replacements : Array.isArray(replRes?.data) ? replRes.data : []);
    setApplications(Array.isArray(appsRes?.applications) ? appsRes.applications : Array.isArray(appsRes?.data) ? appsRes.data : []);
    setTransactions(Array.isArray(txnsRes?.transactions) ? txnsRes.transactions : Array.isArray(txnsRes?.data) ? txnsRes.data : []);
    setLoading(false);
  }, [API_BASE]);

  useEffect(() => {
    const stored =
      typeof window !== 'undefined'
        ? localStorage.getItem('zomocook_token') || localStorage.getItem('userToken') || ''
        : '';
    if (stored) {
      setToken(stored);
      loadDashboardData(stored);
    } else {
      setLoading(false);
      setLoginOpen(true);
    }
  }, [loadDashboardData]);

  const handleLogout = () => {
    Swal.fire({
      icon: 'question',
      title: 'Logout?',
      text: 'Are you sure you want to logout from your Zomocook account?',
      showCancelButton: true,
      confirmButtonText: 'Yes, Logout',
      confirmButtonColor: '#d64045',
    }).then((r) => {
      if (r.isConfirmed) {
        localStorage.removeItem('zomocook_token');
        localStorage.removeItem('userToken');
        localStorage.removeItem('zomocook_user');
        window.dispatchEvent(new Event('zomocook-auth-change'));
        router.push('/');
      }
    });
  };

  const dailyJobs = useMemo(
    () =>
      jobs.filter(
        (j) =>
          j.jobCategory === 'daily' ||
          j.jobType === 'daily' ||
          j.bookingType === 'daily'
      ),
    [jobs]
  );

  const partyJobs = useMemo(
    () =>
      jobs.filter(
        (j) => j.jobCategory === 'party' || j.bookingType === 'party'
      ),
    [jobs]
  );

  const otherJobs = useMemo(
    () =>
      jobs.filter(
        (j) =>
          j.jobCategory !== 'daily' &&
          j.jobType !== 'daily' &&
          j.bookingType !== 'daily' &&
          j.jobCategory !== 'party' &&
          j.bookingType !== 'party'
      ),
    [jobs]
  );

  const activeSubs = useMemo(
    () =>
      subs.filter((s) => {
        const st = String(s.status || '').toLowerCase();
        return st === 'active' || (s.endDate && new Date(s.endDate) > new Date() && st !== 'expired');
      }),
    [subs]
  );

  const expiredSubs = useMemo(
    () => subs.filter((s) => !activeSubs.includes(s)),
    [subs, activeSubs]
  );

  const hiredApps = useMemo(
    () =>
      applications.filter(
        (a) =>
          ['Hired', 'Joined', 'Offer Accepted'].includes(a.status || '') ||
          a.offerStatus === 'accepted'
      ),
    [applications]
  );

  const shortlistedApps = useMemo(
    () =>
      applications.filter((a) =>
        ['Shortlisted', 'Profile Reviewed', 'Applied'].includes(a.status || '')
      ),
    [applications]
  );

  const trialApps = useMemo(
    () =>
      applications.filter((a) =>
        ['Demo Scheduled', 'Demo In Progress', 'Demo Completed', 'Reschedule Requested'].includes(
          a.status || ''
        )
      ),
    [applications]
  );

  const rejectedApps = useMemo(
    () =>
      applications.filter(
        (a) =>
          ['Rejected', 'Not Interested', 'Cancelled', 'Demo Cancelled', 'Offer Rejected', 'Rejected by Cook'].includes(
            a.status || ''
          ) || a.offerStatus === 'rejected'
      ),
    [applications]
  );

  const visibleHiringApps = useMemo(() => {
    const base =
      hiringStage === 'Active'
        ? hiredApps
        : hiringStage === 'Shortlisted'
          ? shortlistedApps
          : hiringStage === 'Trials'
            ? trialApps
            : rejectedApps;
    return base.filter((a) => {
      const q = staffSearch.toLowerCase();
      const hay = `${a.candidate?.name || ''} ${a.candidate?.role || ''} ${a.job?.jobPosition || ''} ${a.job?.title || ''}`.toLowerCase();
      const matchQ = !q || hay.includes(q);
      const st = a.status || 'Active';
      const matchS = staffStatusFilter === 'all' || st.toLowerCase().includes(staffStatusFilter.toLowerCase());
      return matchQ && matchS;
    });
  }, [hiringStage, hiredApps, shortlistedApps, trialApps, rejectedApps, staffSearch, staffStatusFilter]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const tType = String(t.type || '').toLowerCase();
      const cat = tType.includes('package') || tType.includes('sub')
        ? 'Package'
        : tType.includes('replacement')
          ? 'Replacement'
          : 'Booking';
      const matchType = txnTypeFilter === 'all' || cat === txnTypeFilter;
      const stLabel =
        String(t.status || '').toLowerCase() === 'success' || String(t.status || '').toLowerCase() === 'paid'
          ? 'Successful'
          : String(t.status || '').toLowerCase() === 'failed'
            ? 'Failed'
            : 'Pending';
      const matchStatus = txnStatusFilter === 'all' || stLabel === txnStatusFilter;
      const q = txnSearch.toLowerCase();
      const oid = String(t.orderId || t.razorpayOrderId || t.paymentId || t._id).toLowerCase();
      const matchQ = !q || oid.includes(q) || String(t.description || '').toLowerCase().includes(q);
      return matchType && matchStatus && matchQ;
    });
  }, [transactions, txnTypeFilter, txnStatusFilter, txnSearch]);

  const availableReplacements = useMemo(() => {
    return activeSubs.reduce((sum, s) => {
      const limit = Number(s.plan?.replacementLimit ?? 2);
      const used = Number(s.replacementsUsed ?? 0);
      return sum + Math.max(0, limit - used);
    }, 0);
  }, [activeSubs]);

  const copyOtp = (code: string, label: string) => {
    navigator.clipboard?.writeText(code);
    Swal.fire({ icon: 'success', title: `${label} Copied`, text: code, timer: 1200, showConfirmButton: false });
  };

  const shareOtps = (ref: string, startOtp?: string, endOtp?: string) => {
    const msg = `Zomocook Service Verification\nReference: ${ref}\nStart OTP: ${startOtp || '—'}\nEnd OTP: ${endOtp || '—'}\nShare Start OTP when service begins and End OTP only after completion.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleCreateReplacement = async () => {
    if (!token) return;
    setReplaceSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/replacements`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          reason: `${replaceReason}${replaceStaffVal ? ` (${replaceStaffVal})` : ''}`,
          description: replaceNotes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || 'Could not submit replacement request.');
      }
      setReplaceModalOpen(false);
      setReplaceNotes('');
      Swal.fire({ icon: 'success', title: 'Replacement Requested', text: 'Our operations team will review and assign a replacement.' });
      loadDashboardData(token);
    } catch (err: unknown) {
      Swal.fire({ icon: 'error', title: 'Request Failed', text: err instanceof Error ? err.message : 'Error submitting replacement.' });
    } finally {
      setReplaceSubmitting(false);
    }
  };

  const handleScheduleTrialSubmit = async () => {
    if (!trialModalApp || !trialDate || !trialTime || !trialLocation.trim()) {
      Swal.fire({ icon: 'warning', title: 'Missing Details', text: 'Please select trial date, time, and location.' });
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/applications/${trialModalApp._id}/schedule-demo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          demoDate: trialDate,
          demoTime: trialTime,
          demoLocation: trialLocation,
          notes: trialNotes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || 'Could not schedule trial.');
      }
      setTrialModalApp(null);
      Swal.fire({ icon: 'success', title: 'Trial Scheduled!', text: `Trial scheduled for ${trialModalApp.candidate?.name || 'Candidate'}.` });
      loadDashboardData(token);
    } catch (err: unknown) {
      Swal.fire({ icon: 'error', title: 'Failed', text: err instanceof Error ? err.message : 'Error scheduling trial.' });
    }
  };

  const handleSaveProfile = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: editName.trim(),
          email: editEmail.trim(),
          city: editCity.trim(),
          address: editAddress.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || 'Could not update profile.');
      }
      setEditProfileOpen(false);
      Swal.fire({ icon: 'success', title: 'Profile Updated', timer: 1400, showConfirmButton: false });
      loadDashboardData(token);
    } catch (err: unknown) {
      Swal.fire({ icon: 'error', title: 'Update Failed', text: err instanceof Error ? err.message : 'Error saving profile.' });
    }
  };

  const panelTitles: Record<PanelKey, string> = {
    overview: 'Dashboard',
    bookings: 'Bookings',
    packages: 'Packages',
    replacements: 'Replacement History',
    hiring: 'My Hiring',
    transactions: 'Transactions',
    profile: 'My Profile',
  };

  const firstName = String(profile.name || 'Customer').split(' ')[0];
  const latestJob = jobs[0];
  const latestSub = activeSubs[0] || subs[0];
  const latestTxn = transactions[0];

  if (!token && !loading) {
    return (
      <div className="min-h-screen bg-[#f4f7fb] flex flex-col items-center justify-center p-6 text-center">
        <img src="/logo.jpeg" alt="Zomocook" className="w-16 h-16 rounded-2xl shadow mb-4 object-contain bg-white" />
        <h1 className="text-2xl font-black text-[#071d38] mb-2">Customer Dashboard</h1>
        <p className="text-sm text-slate-500 max-w-md mb-6">
          Login with your registered mobile number via OTP to view your bookings, packages, hired staff, and payment receipts.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 font-bold text-sm cursor-pointer"
          >
            ← Back to Website
          </button>
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-[#2467d8] text-white font-bold text-sm shadow cursor-pointer"
          >
            Login with Mobile OTP
          </button>
        </div>
        <CustomerLoginModal
          isOpen={loginOpen}
          onClose={() => setLoginOpen(false)}
          onSuccess={(_u, newTok) => {
            setToken(newTok);
            loadDashboardData(newTok);
          }}
        />
      </div>
    );
  }

  return (
    <div className="zd-app">
      <style jsx global>{`
        .zd-app{--navy:#071d38;--red:#e51f26;--blue:#2467d8;--green:#07866d;--ink:#172b49;--muted:#8290a5;--line:#e7edf4;--bg:#f4f7fb;--shadow:0 8px 28px rgba(12,43,80,.06);min-height:100vh;display:flex;background:var(--bg);color:var(--ink);font-size:13px}
        .zd-sidebar{width:258px;flex:0 0 258px;background:#fff;border-right:1px solid var(--line);display:flex;flex-direction:column;position:fixed;inset:0 auto 0 0;z-index:20}
        .zd-brand{height:78px;padding:0 24px;display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--line);cursor:pointer}
        .zd-brand-mark{width:42px;height:42px;border-radius:13px;background:linear-gradient(145deg,#ff333b,#d80015);display:grid;place-items:center;color:#fff;font-size:23px;font-weight:800;box-shadow:0 5px 12px rgba(229,31,38,.2)}
        .zd-brand-name{font-size:17px;font-weight:800;color:var(--navy)}
        .zd-side-label{padding:25px 24px 9px;color:#9aa6b7;font-size:10px;letter-spacing:1.5px;font-weight:800}
        .zd-nav{padding:0 12px;display:grid;gap:5px}
        .zd-nav button{border:0;background:transparent;border-radius:11px;min-height:46px;padding:0 13px;display:flex;align-items:center;gap:13px;text-align:left;color:#53647d;font-weight:600;font-size:12px;transition:.15s;cursor:pointer}
        .zd-nav button:hover{background:#f5f8fc;color:var(--navy)}
        .zd-nav button.active{background:#edf4ff;color:#1760cb;font-weight:700}
        .zd-nav button.logout-nav{color:#d64045;margin-top:3px}
        .zd-nav button.logout-nav:hover{background:#fff1f1;color:#c92e35}
        .zd-nav .ico{width:20px;text-align:center;font-size:17px}
        .zd-side-help{margin:auto 14px 16px;padding:15px;border-radius:14px;background:#f4f8fd;border:1px solid #e7eef7}
        .zd-side-help strong{display:block;color:var(--navy);font-size:12px}
        .zd-side-help p{margin:6px 0 11px;color:var(--muted);font-size:10px;line-height:1.6}
        .zd-side-help button{background:none;border:0;padding:0;color:#1764cf;font-weight:700;font-size:11px;cursor:pointer}
        .zd-main{margin-left:258px;width:calc(100% - 258px);min-width:0}
        .zd-topbar{height:78px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 34px;position:sticky;top:0;z-index:15}
        .zd-crumb{color:#8290a5;font-size:12px}
        .zd-crumb b{color:var(--navy);font-size:14px}
        .zd-avatar{width:38px;height:38px;border-radius:50%;background:#e8f0ff;color:#1e63cc;display:grid;place-items:center;font-weight:800}
        .zd-userbox{display:flex;align-items:center;gap:9px}
        .zd-userbox strong{display:block;color:var(--navy);font-size:12px}
        .zd-userbox small{color:#96a2b2;font-size:10px}
        .zd-content{max-width:1450px;margin:auto;padding:29px 34px 55px}
        .zd-welcome{display:flex;justify-content:space-between;align-items:center;gap:18px;margin-bottom:23px}
        .zd-welcome h1{font-size:23px;line-height:1.3;color:var(--navy);margin:0 0 5px;font-weight:800}
        .zd-welcome p{margin:0;color:var(--muted);font-size:12px}
        .zd-btn{border:1px solid var(--line);background:#fff;color:#40536f;padding:10px 15px;border-radius:10px;font-weight:700;font-size:11px;cursor:pointer;transition:.15s}
        .zd-btn:hover{filter:brightness(.97);transform:translateY(-1px)}
        .zd-btn.primary{border-color:var(--blue);background:var(--blue);color:#fff;box-shadow:0 5px 12px rgba(36,103,216,.18)}
        .zd-btn.back-website{background:linear-gradient(135deg,#7f1018 0%,#4b0710 55%,#2b050a 100%);border:1px solid #650c16;color:#fff}
        .zd-btn.green{background:var(--green);border-color:var(--green);color:#fff}
        .zd-btn.small{padding:8px 11px;font-size:10px}
        .zd-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-bottom:23px}
        .zd-stat{background:#fff;border:1px solid var(--line);border-radius:14px;padding:17px 18px;box-shadow:var(--shadow)}
        .zd-stat-top{display:flex;align-items:center;justify-content:space-between;color:#7d8ba0;font-size:10px;font-weight:600}
        .zd-stat-icon{width:33px;height:33px;border-radius:10px;background:#eef5ff;color:#286bd2;display:grid;place-items:center;font-size:16px}
        .zd-stat strong{display:block;color:var(--navy);font-size:23px;margin-top:8px}
        .zd-stat small{color:#8b98aa;font-size:10px}
        .zd-section-head{display:flex;align-items:center;justify-content:space-between;gap:15px;margin:0 0 17px}
        .zd-section-head h2{font-size:17px;color:var(--navy);margin:0;font-weight:800}
        .zd-section-head p{font-size:11px;color:var(--muted);margin:4px 0 0}
        .zd-tabs{display:flex;gap:7px;padding:5px;background:#edf2f8;border-radius:11px;margin-bottom:17px;width:max-content;max-width:100%;overflow:auto}
        .zd-tabs button{border:0;background:transparent;border-radius:8px;padding:9px 15px;color:#6f7e94;font-size:11px;font-weight:700;white-space:nowrap;cursor:pointer}
        .zd-tabs button.active{background:#fff;color:#1764cf;box-shadow:0 2px 8px rgba(11,43,80,.08)}
        .zd-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
        .zd-card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;box-shadow:var(--shadow);min-width:0}
        .zd-card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
        .zd-card h3{margin:0;color:var(--navy);font-size:13px;font-weight:800}
        .zd-subline{color:var(--muted);font-size:10px;margin-top:5px}
        .pill{display:inline-flex;align-items:center;gap:6px;padding:6px 9px;border-radius:30px;font-size:10px;font-weight:700;white-space:nowrap;background:#eef3f9;color:#61718a}
        .pill:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
        .pill.green{background:#e8f7f2;color:#07866d}
        .pill.blue{background:#eaf2ff;color:#2467d8}
        .pill.orange{background:#fff4e4;color:#b97812}
        .pill.red{background:#fff0f0;color:#d43b42}
        .zd-data-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 18px;margin:17px 0}
        .zd-data-item span{display:block;color:#91a0b4;font-size:10px;margin-bottom:4px}
        .zd-data-item strong{color:#273c5c;font-size:11px;font-weight:700;overflow-wrap:anywhere}
        .zd-card-foot{border-top:1px solid #edf1f6;padding-top:13px;display:flex;justify-content:space-between;align-items:center;gap:10px}
        .zd-amount{font-size:17px;font-weight:800;color:var(--navy)}
        .zd-otp-panel{margin:14px 0 2px;padding:13px;border:1px solid #dce9f8;border-radius:11px;background:linear-gradient(135deg,#f5f9ff,#eef5ff)}
        .zd-otp-row{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:8px}
        .zd-otp-item{background:#fff;border:1px solid #e4ebf5;border-radius:9px;padding:9px}
        .zd-otp-item span{display:block;color:#8190a5;font-size:9px;margin-bottom:4px}
        .zd-otp-code{font-size:17px;letter-spacing:3px;font-weight:800;color:#1764cf}
        .zd-package-price{font-size:24px;font-weight:800;color:var(--navy);margin:13px 0 2px}
        .zd-benefits{list-style:none;padding:13px 0 0;margin:13px 0 16px;border-top:1px solid var(--line);display:grid;gap:8px}
        .zd-benefits li{font-size:10.5px;color:#52637b;display:flex;gap:8px}
        .zd-benefits li:before{content:"✓";color:#07866d;font-weight:800}
        .zd-table-wrap{overflow:auto;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow)}
        .zd-table-wrap table{width:100%;border-collapse:collapse;min-width:740px}
        .zd-table-wrap th{background:#f8fafd;color:#8290a5;font-size:10px;text-transform:uppercase;padding:14px 15px;text-align:left}
        .zd-table-wrap td{padding:14px 15px;border-top:1px solid #edf1f6;color:#41536e;font-size:11px}
        .zd-staff-card{display:flex;align-items:center;gap:14px}
        .zd-staff-avatar{width:47px;height:47px;flex:0 0 47px;border-radius:13px;background:#eaf2ff;color:#2166cf;display:grid;place-items:center;font-weight:800;font-size:15px}
        .zd-filters{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:14px}
        .zd-filters input,.zd-filters select{height:39px;border:1px solid #dfe6ef;border-radius:9px;background:#fff;padding:0 11px;color:#41536e;font-size:11px;outline:0}
        .zd-notice{padding:11px 13px;border-radius:10px;background:#f1f7ff;color:#58708f;font-size:10.5px;line-height:1.6;margin-bottom:12px}
        .zd-empty{background:#fff;border:1px solid var(--line);border-radius:14px;padding:38px 20px;text-align:center;color:var(--muted);font-size:12px}
        .zd-mobile-menu{display:none;border:0;background:#eef3fa;color:#23405f;border-radius:9px;width:37px;height:37px;font-size:18px;cursor:pointer}
        @media(max-width:1050px){.zd-sidebar{width:225px;flex-basis:225px}.zd-main{margin-left:225px;width:calc(100% - 225px)}.zd-content{padding:24px}.zd-stats{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:760px){.zd-sidebar{transform:translateX(-100%);transition:.2s;width:260px}.zd-sidebar.open{transform:translateX(0);box-shadow:12px 0 35px rgba(0,20,46,.18)}.zd-main{margin-left:0;width:100%}.zd-topbar{height:65px;padding:0 15px}.zd-mobile-menu{display:block}.zd-content{padding:20px 14px 40px}.zd-welcome{align-items:flex-start;flex-direction:column}.zd-cards{grid-template-columns:1fr}}
      `}</style>

      {/* Sidebar */}
      <aside className={`zd-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="zd-brand" onClick={() => router.push('/')}>
          <img
            src="/logo.jpeg"
            alt="Zomocook"
            className="w-[42px] h-[42px] rounded-[13px] object-contain bg-white shadow-[0_5px_12px_rgba(229,31,38,.12)] border border-slate-100 shrink-0"
          />
          <div>
            <div className="zd-brand-name">ZOMOCOOK</div>
            <div style={{ fontSize: 9, letterSpacing: '1.5px', color: '#8a98aa', fontWeight: 700 }}>CUSTOMER PORTAL</div>
          </div>
        </div>
        <div className="zd-side-label">MY ACCOUNT</div>
        <nav className="zd-nav">
          {([
            ['overview', <LayoutDashboard key="ov" className="w-[18px] h-[18px]" />, 'Dashboard'],
            ['bookings', <CalendarCheck key="bk" className="w-[18px] h-[18px]" />, 'Bookings'],
            ['packages', <Package key="pk" className="w-[18px] h-[18px]" />, 'Packages'],
            ['replacements', <RefreshCw key="rp" className="w-[18px] h-[18px]" />, 'Replacement History'],
            ['hiring', <Users key="hr" className="w-[18px] h-[18px]" />, 'My Hiring'],
            ['transactions', <Receipt key="tx" className="w-[18px] h-[18px]" />, 'Transactions'],
            ['profile', <User key="pr" className="w-[18px] h-[18px]" />, 'My Profile'],
          ] as Array<[PanelKey, React.ReactNode, string]>).map(([key, ico, label]) => (
            <button
              key={key}
              type="button"
              className={activePanel === key ? 'active' : ''}
              onClick={() => {
                setActivePanel(key);
                setSidebarOpen(false);
              }}
            >
              <span className="ico flex items-center justify-center">{ico}</span>
              {label}
            </button>
          ))}
          <button type="button" className="logout-nav" onClick={handleLogout}>
            <span className="ico flex items-center justify-center"><LogOut className="w-[18px] h-[18px]" /></span>Logout
          </button>
        </nav>
        <div className="zd-side-help">
          <strong>Need any assistance?</strong>
          <p>Our support team is here to help with your hiring and bookings.</p>
          <button type="button" onClick={() => setSupportModalOpen(true)}>Contact Support →</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="zd-main">
        <header className="zd-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="zd-mobile-menu" type="button" onClick={() => setSidebarOpen((p) => !p)}>☰</button>
            <div className="zd-crumb"><b>{panelTitles[activePanel]}</b></div>
          </div>
          <div className="zd-userbox">
            <div className="zd-avatar">{initials(profile.name)}</div>
            <div>
              <strong>{profile.name || 'Zomocook Customer'}</strong>
              <small>{profile.phone ? `+91 ${String(profile.phone).replace(/\D/g, '').slice(-10)}` : 'Verified Account'}</small>
            </div>
          </div>
        </header>

        <div className="zd-content">
          <div className="zd-welcome">
            <div>
              <h1>Welcome back, {firstName}! 👋</h1>
              <p>Manage your bookings, packages and hired staff from one place.</p>
            </div>
            <div style={{ display: 'flex', gap: 9 }}>
              <button className="zd-btn back-website" type="button" onClick={() => router.push('/')}>
                ← Back to website
              </button>
              <button className="zd-btn primary" type="button" onClick={() => setNewBookingOpen(true)}>
                + New Booking
              </button>
            </div>
          </div>

          <div className="zd-stats">
            <div className="zd-stat">
              <div className="zd-stat-top">Total Bookings <span className="zd-stat-icon">▣</span></div>
              <strong>{String(jobs.length).padStart(2, '0')}</strong>
              <small>Across all services</small>
            </div>
            <div className="zd-stat">
              <div className="zd-stat-top">Active Packages <span className="zd-stat-icon">♧</span></div>
              <strong>{String(activeSubs.length).padStart(2, '0')}</strong>
              <small>{expiredSubs.length} expired</small>
            </div>
            <div className="zd-stat">
              <div className="zd-stat-top">Hired Staff <span className="zd-stat-icon">♙</span></div>
              <strong>{String(hiredApps.length).padStart(2, '0')}</strong>
              <small>Currently active</small>
            </div>
            <div className="zd-stat">
              <div className="zd-stat-top">Available Replacements <span className="zd-stat-icon">⟳</span></div>
              <strong>{String(availableReplacements).padStart(2, '0')}</strong>
              <small>As per package benefits</small>
            </div>
          </div>

          {loading ? (
            <div className="zd-empty">Loading your Zomocook account data...</div>
          ) : (
            <>
              {/* OVERVIEW */}
              {activePanel === 'overview' && (
                <section>
                  <div className="zd-section-head">
                    <div><h2>Account Overview</h2><p>Your recent activity and hiring summary.</p></div>
                    <span className="pill green">Account Active</span>
                  </div>
                  <div className="zd-cards">
                    <div className="zd-card">
                      <div className="zd-card-head">
                        <div>
                          <h3>Recent Booking</h3>
                          <div className="zd-subline">Booking ID: {latestJob?.jobCode || latestJob?._id?.slice(-8) || 'No bookings yet'}</div>
                        </div>
                        <span className={pillClassForStatus(latestJob?.status || 'New')}>{latestJob?.status || 'No Data'}</span>
                      </div>
                      {latestJob ? (
                        <div className="zd-data-grid">
                          <div className="zd-data-item"><span>Service</span><strong>{latestJob.title || latestJob.jobCategory || 'Staff Hiring'}</strong></div>
                          <div className="zd-data-item"><span>Booking Date</span><strong>{fmtDate(latestJob.createdAt)}</strong></div>
                          <div className="zd-data-item"><span>Location</span><strong>{latestJob.city || latestJob.location || '—'}</strong></div>
                          <div className="zd-data-item"><span>Amount</span><strong>{fmtMoney(latestJob.pricing?.total || latestJob.totalAmount || latestJob.advanceAmount || 299)}</strong></div>
                        </div>
                      ) : (
                        <div className="zd-notice" style={{ marginTop: 14 }}>You have not placed any booking yet. Click &ldquo;+ New Booking&rdquo; to get started.</div>
                      )}
                      <div className="zd-card-foot">
                        <span style={{ color: 'var(--muted)' }}>Latest booking update</span>
                        <button className="zd-btn small" type="button" onClick={() => setActivePanel('bookings')}>View Booking</button>
                      </div>
                    </div>

                    <div className="zd-card">
                      <div className="zd-card-head">
                        <div>
                          <h3>{latestSub?.plan?.name || latestSub?.planName || 'Service Package'}</h3>
                          <div className="zd-subline">Package ID: {latestSub?._id?.slice(-8).toUpperCase() || 'No active plan'}</div>
                        </div>
                        <span className={pillClassForStatus(latestSub?.status || 'Pending')}>{latestSub?.status || 'None'}</span>
                      </div>
                      <div className="zd-package-price">{fmtMoney(latestSub?.totalAmount || latestSub?.amountPaid || latestSub?.plan?.price || 0)}</div>
                      <div style={{ color: 'var(--muted)', fontSize: 10.5 }}>
                        {latestSub?.endDate ? `Valid until ${fmtDate(latestSub.endDate)}` : 'No active package yet'}
                      </div>
                      <div className="zd-data-grid">
                        <div className="zd-data-item"><span>Replacement Balance</span><strong>{availableReplacements} available</strong></div>
                        <div className="zd-data-item"><span>Support Validity</span><strong>{latestSub?.plan?.durationDays ? `${latestSub.plan.durationDays} Days` : '—'}</strong></div>
                      </div>
                      <div className="zd-card-foot">
                        <span style={{ color: 'var(--muted)' }}>Package benefits available</span>
                        <button className="zd-btn small" type="button" onClick={() => setActivePanel('packages')}>View Benefits</button>
                      </div>
                    </div>

                    <div className="zd-card">
                      <div className="zd-card-head">
                        <div><h3>My Hired Staff</h3></div>
                        <span className="pill green">{hiredApps.length} Active</span>
                      </div>
                      {hiredApps.length > 0 ? (
                        <div style={{ display: 'grid', gap: 12, margin: '14px 0' }}>
                          {hiredApps.slice(0, 2).map((app) => (
                            <div key={app._id} className="zd-staff-card">
                              <div className="zd-staff-avatar">{initials(app.candidate?.name)}</div>
                              <div style={{ flex: 1 }}>
                                <strong style={{ display: 'block', color: 'var(--navy)' }}>{app.candidate?.name || 'Staff Member'}</strong>
                                <small style={{ color: 'var(--muted)' }}>{app.job?.jobPosition || app.candidate?.role || 'Cook'} · {fmtDate(app.updatedAt)}</small>
                              </div>
                              <span className="pill green">Active</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="zd-notice" style={{ marginTop: 14 }}>No hired staff yet. Shortlisted &amp; trial candidates appear under My Hiring.</div>
                      )}
                      <div className="zd-card-foot">
                        <span style={{ color: 'var(--muted)' }}>View all candidates</span>
                        <button className="zd-btn small" type="button" onClick={() => setActivePanel('hiring')}>My Hiring</button>
                      </div>
                    </div>

                    <div className="zd-card">
                      <div className="zd-card-head">
                        <div><h3>Recent Transaction</h3></div>
                        <span className={pillClassForStatus(latestTxn?.status || 'Pending')}>{latestTxn?.status || 'None'}</span>
                      </div>
                      <div className="zd-package-price">{fmtMoney(latestTxn?.amount || 0)}</div>
                      <div style={{ color: 'var(--muted)', fontSize: 10.5 }}>
                        {latestTxn ? `Order ID: ${latestTxn.orderId || latestTxn.razorpayOrderId || String(latestTxn._id || '').slice(-8)} · ${fmtDate(latestTxn.createdAt)}` : 'No transactions recorded yet'}
                      </div>
                      {latestTxn && (
                        <div className="zd-data-grid">
                          <div className="zd-data-item"><span>Description</span><strong>{latestTxn.description || latestTxn.type || 'Zomocook Payment'}</strong></div>
                          <div className="zd-data-item"><span>Gateway</span><strong>{(latestTxn.gateway || 'Cashfree').toUpperCase()}</strong></div>
                        </div>
                      )}
                      <div className="zd-card-foot">
                        <span style={{ color: 'var(--muted)' }}>Payment history</span>
                        <button className="zd-btn small" type="button" onClick={() => setActivePanel('transactions')}>View Transactions</button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* BOOKINGS */}
              {activePanel === 'bookings' && (
                <section>
                  <div className="zd-section-head">
                    <div><h2>My Bookings</h2><p>Track your daily staff, chef-for-party, and cook hiring bookings.</p></div>
                    <button className="zd-btn primary" type="button" onClick={() => setNewBookingOpen(true)}>+ New Booking</button>
                  </div>
                  <div className="zd-tabs">
                    <button type="button" className={bookingTab === 'daily' ? 'active' : ''} onClick={() => setBookingTab('daily')}>
                      Daily Basis Staff ({dailyJobs.length})
                    </button>
                    <button type="button" className={bookingTab === 'party' ? 'active' : ''} onClick={() => setBookingTab('party')}>
                      Chef for Party ({partyJobs.length})
                    </button>
                    <button type="button" className={bookingTab === 'all' ? 'active' : ''} onClick={() => setBookingTab('all')}>
                      Home &amp; Commercial ({otherJobs.length})
                    </button>
                  </div>

                  {(() => {
                    const list = bookingTab === 'daily' ? dailyJobs : bookingTab === 'party' ? partyJobs : otherJobs;
                    if (!list.length) {
                      return <div className="zd-empty">No bookings found in this category yet.</div>;
                    }
                    return (
                      <div className="zd-cards">
                        {list.map((j) => {
                          const staffText =
                            j.commercialStaffList?.map((s) => `${s.count || 1} ${s.role || 'Staff'}`).join(', ') ||
                            j.staffRequirements?.map((s) => `${s.count || 1} ${s.role || 'Staff'}`).join(', ') ||
                            j.packageOrGuestOrVacancy ||
                            j.title ||
                            'Staff';
                          const amt = j.pricing?.total || j.pricing?.totalAmount || j.totalAmount || j.advanceAmount || 299;
                          return (
                            <div key={j._id} className="zd-card">
                              <div className="zd-card-head">
                                <div>
                                  <h3>{j.title || 'Zomocook Booking'}</h3>
                                  <div className="zd-subline">Booking ID: {j.jobCode || String(j._id || '').slice(-8)}</div>
                                </div>
                                <span className={pillClassForStatus(j.status)}>{j.status || 'New'}</span>
                              </div>
                              <div className="zd-data-grid">
                                <div className="zd-data-item"><span>Booking Date</span><strong>{fmtDate(j.createdAt)}</strong></div>
                                <div className="zd-data-item"><span>Service / Event Date</span><strong>{fmtDate(j.dateOfEvent || j.startDate || j.createdAt)}</strong></div>
                                <div className="zd-data-item"><span>Requirement</span><strong>{staffText}</strong></div>
                                <div className="zd-data-item"><span>Location</span><strong>{j.city || j.location || '—'}</strong></div>
                              </div>
                              {(j.startOtp || j.endOtp) && (
                                <div className="zd-otp-panel">
                                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <strong style={{ fontSize: 11, color: 'var(--navy)' }}>Service Verification OTPs</strong>
                                    <small style={{ fontSize: 9.5, color: 'var(--muted)' }}>Share with assigned staff</small>
                                  </div>
                                  <div className="zd-otp-row">
                                    <div className="zd-otp-item">
                                      <span>START OTP</span>
                                      <strong className="zd-otp-code">{j.startOtp || '—'}</strong>
                                    </div>
                                    <div className="zd-otp-item">
                                      <span>END OTP</span>
                                      <strong className="zd-otp-code">{j.endOtp || '—'}</strong>
                                    </div>
                                  </div>
                                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                                    {j.startOtp && <button type="button" className="zd-btn small" onClick={() => copyOtp(j.startOtp!, 'Start OTP')}>Copy Start OTP</button>}
                                    {j.endOtp && <button type="button" className="zd-btn small" onClick={() => copyOtp(j.endOtp!, 'End OTP')}>Copy End OTP</button>}
                                    <button type="button" className="zd-btn small green" onClick={() => shareOtps(j.jobCode || j._id, j.startOtp, j.endOtp)}>Share OTPs</button>
                                  </div>
                                </div>
                              )}
                              <div className="zd-card-foot" style={{ marginTop: 12 }}>
                                <strong className="zd-amount">{fmtMoney(amt)}</strong>
                                <button
                                  type="button"
                                  className="zd-btn small"
                                  onClick={() =>
                                    setGenericModal({
                                      title: `Booking Details · ${j.jobCode || String(j._id || '').slice(-8)}`,
                                      content: (
                                        <div className="zd-data-grid">
                                          <div className="zd-data-item"><span>Title</span><strong>{j.title || '—'}</strong></div>
                                          <div className="zd-data-item"><span>Status</span><strong>{j.status || 'New'}</strong></div>
                                          <div className="zd-data-item"><span>Payment Status</span><strong>{(j.paymentStatus || 'pending').toUpperCase()}</strong></div>
                                          <div className="zd-data-item"><span>City</span><strong>{j.city || '—'}</strong></div>
                                          <div className="zd-data-item"><span>Address</span><strong>{j.address || j.location || '—'}</strong></div>
                                          <div className="zd-data-item"><span>Salary / Amount</span><strong>{j.salaryRange || fmtMoney(amt)}</strong></div>
                                        </div>
                                      ),
                                    })
                                  }
                                >
                                  See More Details
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </section>
              )}

              {/* PACKAGES */}
              {activePanel === 'packages' && (
                <section>
                  <div className="zd-section-head">
                    <div><h2>My Packages</h2><p>Check package validity, benefits and replacement balance.</p></div>
                    <button className="zd-btn primary" type="button" onClick={() => setNewBookingOpen(true)}>Upgrade Package</button>
                  </div>
                  <div className="zd-tabs">
                    <button type="button" className={packageTab === 'active' ? 'active' : ''} onClick={() => setPackageTab('active')}>
                      Active Packages ({activeSubs.length})
                    </button>
                    <button type="button" className={packageTab === 'expired' ? 'active' : ''} onClick={() => setPackageTab('expired')}>
                      Expired Packages ({expiredSubs.length})
                    </button>
                  </div>
                  {(() => {
                    const list = packageTab === 'active' ? activeSubs : expiredSubs;
                    if (!list.length) {
                      return <div className="zd-empty">No {packageTab} packages found in your account.</div>;
                    }
                    return (
                      <div className="zd-cards">
                        {list.map((s, idx) => {
                          const planName = s.plan?.name || s.planName || 'Zomocook Package';
                          const replLimit = Number(s.plan?.replacementLimit ?? 2);
                          const replLeft = Math.max(0, replLimit - Number(s.replacementsUsed ?? 0));
                          const rawSubId = String(s?._id || (s as unknown as { id?: string; subscriptionId?: string })?.id || (s as unknown as { subscriptionId?: string })?.subscriptionId || `PKG-${idx + 1}`);
                          return (
                            <div key={`${rawSubId}-${idx}`} className="zd-card">
                              <div className="zd-card-head">
                                <div>
                                  <h3>{planName}</h3>
                                  <div className="zd-subline">Package ID: {rawSubId.slice(-8).toUpperCase()}</div>
                                </div>
                                <span className={pillClassForStatus(s.status)}>{s.status || 'Active'}</span>
                              </div>
                              <div className="zd-package-price">{fmtMoney(s.totalAmount || s.amountPaid || s.plan?.price || 0)}</div>
                              <div style={{ color: 'var(--muted)', fontSize: 10.5 }}>
                                Purchased: {fmtDate(s.startDate)} · Valid until: {fmtDate(s.endDate)}
                              </div>
                              <ul className="zd-benefits">
                                {(s.plan?.features && s.plan.features.length > 0
                                  ? s.plan.features
                                  : ['Candidate profile shortlisting', 'Interview & trial coordination', 'Document verification support', 'Replacement support as per plan']
                                ).map((f) => (
                                  <li key={f}>{f}</li>
                                ))}
                              </ul>
                              <div className="zd-data-grid">
                                <div className="zd-data-item"><span>Replacement Available</span><strong>{replLeft} of {replLimit}</strong></div>
                                <div className="zd-data-item"><span>Days Remaining</span><strong>{s.remainingDays !== undefined ? `${Math.max(0, s.remainingDays)} Days` : '—'}</strong></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </section>
              )}

              {/* REPLACEMENTS */}
              {activePanel === 'replacements' && (
                <section>
                  <div className="zd-section-head">
                    <div><h2>Replacement History</h2><p>Review previous requests and raise a new replacement request.</p></div>
                    <button className="zd-btn primary" type="button" onClick={() => setReplaceModalOpen(true)}>+ Add Replacement</button>
                  </div>
                  {replacements.length === 0 ? (
                    <div className="zd-empty">No replacement requests raised yet.</div>
                  ) : (
                    <div className="zd-cards">
                      {replacements.map((r) => (
                        <div key={r._id} className="zd-card">
                          <div className="zd-card-head">
                            <div>
                              <h3>Replacement #{r.replacementCode || String(r._id || '').slice(-6).toUpperCase()}</h3>
                              <div className="zd-subline">
                                {r.oldCandidate?.name ? `Staff: ${r.oldCandidate.name}` : r.job?.title || 'Staff Replacement'}
                              </div>
                            </div>
                            <span className={pillClassForStatus(r.status)}>{r.status || 'In Review'}</span>
                          </div>
                          <div className="zd-data-grid">
                            <div className="zd-data-item"><span>Request Date</span><strong>{fmtDate(r.createdAt)}</strong></div>
                            <div className="zd-data-item"><span>Reason</span><strong>{r.reason || 'Not specified'}</strong></div>
                            <div className="zd-data-item"><span>Assigned Team</span><strong>{r.assignedManager?.name || 'Operations Team'}</strong></div>
                            <div className="zd-data-item"><span>Joining Date</span><strong>{fmtDate(r.newJoiningDate)}</strong></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* MY HIRING */}
              {activePanel === 'hiring' && (
                <section>
                  <div className="zd-section-head">
                    <div><h2>My Hiring</h2><p>View your active hired, shortlisted, trial, and rejected candidates.</p></div>
                  </div>
                  <div className="zd-tabs">
                    <button type="button" className={hiringStage === 'Active' ? 'active' : ''} onClick={() => setHiringStage('Active')}>
                      Hired / Active ({hiredApps.length})
                    </button>
                    <button type="button" className={hiringStage === 'Shortlisted' ? 'active' : ''} onClick={() => setHiringStage('Shortlisted')}>
                      Shortlisted ({shortlistedApps.length})
                    </button>
                    <button type="button" className={hiringStage === 'Trials' ? 'active' : ''} onClick={() => setHiringStage('Trials')}>
                      Trials ({trialApps.length})
                    </button>
                    <button type="button" className={hiringStage === 'Rejected' ? 'active' : ''} onClick={() => setHiringStage('Rejected')}>
                      Rejected ({rejectedApps.length})
                    </button>
                  </div>
                  <div className="zd-filters">
                    <input
                      value={staffSearch}
                      onChange={(e) => setStaffSearch(e.target.value)}
                      placeholder="Search by staff name or role..."
                    />
                    <select value={staffStatusFilter} onChange={(e) => setStaffStatusFilter(e.target.value)}>
                      <option value="all">All in selected stage</option>
                      <option value="Active">Active</option>
                      <option value="Hired">Hired</option>
                      <option value="Shortlisted">Shortlisted</option>
                    </select>
                  </div>

                  {visibleHiringApps.length === 0 ? (
                    <div className="zd-empty">No candidates in {hiringStage} stage yet.</div>
                  ) : (
                    <div className="zd-cards">
                      {visibleHiringApps.map((app) => {
                        const cName = app.candidate?.name || 'Candidate';
                        const cRole = app.job?.jobPosition || app.candidate?.role || 'Cook / Staff';
                        return (
                          <div key={app._id} className="zd-card">
                            <div className="zd-card-head">
                              <div className="zd-staff-card">
                                <div className="zd-staff-avatar">{initials(cName)}</div>
                                <div>
                                  <strong style={{ display: 'block', color: 'var(--navy)' }}>{cName}</strong>
                                  <small style={{ color: 'var(--muted)' }}>{cRole} · {app.job?.jobCategory || 'Staffing'}</small>
                                </div>
                              </div>
                              <div style={{ position: 'relative' }}>
                                {hiringStage === 'Active' ? (
                                  <>
                                    <button
                                      type="button"
                                      style={{ border: '1px solid var(--line)', background: '#fff', width: 32, height: 32, borderRadius: 9, cursor: 'pointer' }}
                                      onClick={() => setOpenDotsId(openDotsId === app._id ? null : app._id)}
                                    >
                                      ⋮
                                    </button>
                                    {openDotsId === app._id && (
                                      <div style={{ position: 'absolute', right: 0, top: 36, zIndex: 10, background: '#fff', border: '1px solid var(--line)', borderRadius: 10, boxShadow: '0 10px 28px rgba(12,43,80,.15)', minWidth: 165, padding: 5 }}>
                                        <button
                                          type="button"
                                          style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 10px', border: 0, background: '#fff', fontSize: 11, cursor: 'pointer' }}
                                          onClick={() => {
                                            setOpenDotsId(null);
                                            setReplaceStaffVal(`${cName} - ${cRole}`);
                                            setReplaceModalOpen(true);
                                          }}
                                        >
                                          ↻ Create Replacement
                                        </button>
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <span className={pillClassForStatus(app.status)}>{app.status}</span>
                                )}
                              </div>
                            </div>
                            <div className="zd-data-grid">
                              <div className="zd-data-item"><span>Expected / Salary</span><strong>{app.candidate?.expectedSalary || app.job?.salaryRange || 'Negotiable'}</strong></div>
                              <div className="zd-data-item"><span>Experience</span><strong>{app.candidate?.experience || 'Verified'}</strong></div>
                              <div className="zd-data-item"><span>Date</span><strong>{app.demoDate ? `${fmtDate(app.demoDate)} ${app.demoTime || ''}` : fmtDate(app.updatedAt || app.createdAt)}</strong></div>
                              <div className="zd-data-item"><span>Location</span><strong>{app.job?.city || app.candidate?.city || '—'}</strong></div>
                            </div>
                            {hiringStage === 'Trials' && (app.trialStartOtp || app.trialEndOtp) && (
                              <div className="zd-otp-panel">
                                <strong style={{ fontSize: 11, color: 'var(--navy)' }}>Trial Verification OTPs</strong>
                                <div className="zd-otp-row">
                                  <div className="zd-otp-item"><span>START OTP</span><strong className="zd-otp-code">{app.trialStartOtp || '—'}</strong></div>
                                  <div className="zd-otp-item"><span>END OTP</span><strong className="zd-otp-code">{app.trialEndOtp || '—'}</strong></div>
                                </div>
                              </div>
                            )}
                            {hiringStage === 'Shortlisted' && (
                              <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginTop: 10 }}>
                                <button
                                  type="button"
                                  className="zd-btn primary small"
                                  onClick={() => {
                                    setTrialModalApp(app);
                                    setTrialLocation(profile.city || app.job?.city || '');
                                  }}
                                >
                                  Schedule Trials
                                </button>
                                <button
                                  type="button"
                                  className="zd-btn small"
                                  onClick={() =>
                                    setGenericModal({
                                      title: `Candidate Profile · ${cName}`,
                                      content: (
                                        <div className="zd-data-grid">
                                          <div className="zd-data-item"><span>Name</span><strong>{cName}</strong></div>
                                          <div className="zd-data-item"><span>Role</span><strong>{cRole}</strong></div>
                                          <div className="zd-data-item"><span>Experience</span><strong>{app.candidate?.experience || '—'}</strong></div>
                                          <div className="zd-data-item"><span>Expected Salary</span><strong>{app.candidate?.expectedSalary || '—'}</strong></div>
                                          <div className="zd-data-item"><span>City</span><strong>{app.candidate?.city || '—'}</strong></div>
                                          <div className="zd-data-item"><span>Status</span><strong>{app.status}</strong></div>
                                        </div>
                                      ),
                                    })
                                  }
                                >
                                  View Full Profile
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              )}

              {/* TRANSACTIONS */}
              {activePanel === 'transactions' && (
                <section>
                  <div className="zd-section-head">
                    <div><h2>Transactions</h2><p>All payments made for Zomocook services and packages.</p></div>
                    <button className="zd-btn" type="button" onClick={() => window.print()}>Print Statement</button>
                  </div>
                  <div className="zd-filters">
                    <select value={txnTypeFilter} onChange={(e) => setTxnTypeFilter(e.target.value)}>
                      <option value="all">All Services</option>
                      <option value="Package">Packages</option>
                      <option value="Booking">Bookings</option>
                      <option value="Replacement">Replacement</option>
                    </select>
                    <select value={txnStatusFilter} onChange={(e) => setTxnStatusFilter(e.target.value)}>
                      <option value="all">All Statuses</option>
                      <option value="Successful">Successful</option>
                      <option value="Pending">Pending</option>
                      <option value="Failed">Failed</option>
                    </select>
                    <input value={txnSearch} onChange={(e) => setTxnSearch(e.target.value)} placeholder="Search payment ID..." />
                  </div>
                  {filteredTransactions.length === 0 ? (
                    <div className="zd-empty">No matching transactions found.</div>
                  ) : (
                    <div className="zd-table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Payment ID</th>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Method</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Receipt</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredTransactions.map((t) => {
                            const pid = t.orderId || t.razorpayOrderId || t.paymentId || String(t._id || '').slice(-8);
                            const st = String(t.status || '').toLowerCase();
                            const stLabel = st === 'success' || st === 'paid' ? 'Successful' : st === 'failed' ? 'Failed' : 'Pending';
                            return (
                              <tr key={t._id}>
                                <td><strong>{pid}</strong></td>
                                <td>{fmtDate(t.createdAt)}</td>
                                <td>{t.description || t.type || 'Zomocook Payment'}</td>
                                <td>{(t.gateway || 'Cashfree').toUpperCase()}</td>
                                <td><strong>{fmtMoney(t.amount)}</strong></td>
                                <td><span className={pillClassForStatus(stLabel)}>{stLabel}</span></td>
                                <td>
                                  <button
                                    type="button"
                                    className="zd-btn small"
                                    onClick={() =>
                                      setGenericModal({
                                        title: `Payment Receipt · ${pid}`,
                                        content: (
                                          <div className="zd-data-grid">
                                            <div className="zd-data-item"><span>Payment ID</span><strong>{pid}</strong></div>
                                            <div className="zd-data-item"><span>Amount</span><strong>{fmtMoney(t.amount)}</strong></div>
                                            <div className="zd-data-item"><span>Status</span><strong>{stLabel}</strong></div>
                                            <div className="zd-data-item"><span>Date</span><strong>{fmtDate(t.createdAt)}</strong></div>
                                            <div className="zd-data-item"><span>Description</span><strong>{t.description || t.type || 'Service Payment'}</strong></div>
                                            <div className="zd-data-item"><span>Gateway</span><strong>{(t.gateway || 'Cashfree').toUpperCase()}</strong></div>
                                          </div>
                                        ),
                                      })
                                    }
                                  >
                                    View Receipt
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              )}

              {/* PROFILE */}
              {activePanel === 'profile' && (
                <section>
                  <div className="zd-section-head">
                    <div><h2>My Profile</h2><p>Manage your contact and service address details.</p></div>
                    <button className="zd-btn primary" type="button" onClick={() => setEditProfileOpen(true)}>Edit Profile</button>
                  </div>
                  <div className="zd-card" style={{ maxWidth: 760 }}>
                    <div className="zd-staff-card" style={{ marginBottom: 20 }}>
                      <div className="zd-avatar" style={{ width: 54, height: 54, fontSize: 17 }}>{initials(profile.name)}</div>
                      <div>
                        <strong style={{ fontSize: 15, display: 'block', color: 'var(--navy)' }}>{profile.name || 'Customer'}</strong>
                        <small style={{ color: 'var(--muted)' }}>Verified Mobile Account</small>
                      </div>
                      <span className="pill green" style={{ marginLeft: 'auto' }}>Verified</span>
                    </div>
                    <div className="zd-data-grid">
                      <div className="zd-data-item"><span>Mobile Number</span><strong>{profile.phone ? `+91 ${String(profile.phone).replace(/\D/g, '').slice(-10)}` : '—'}</strong></div>
                      <div className="zd-data-item"><span>Email Address</span><strong>{profile.email || 'Not provided'}</strong></div>
                      <div className="zd-data-item"><span>City</span><strong>{profile.city || 'Not provided'}</strong></div>
                      <div className="zd-data-item"><span>Default Address</span><strong>{profile.address || 'Not provided'}</strong></div>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      {/* Generic Info Modal */}
      {genericModal && (
        <div className="fixed inset-0 z-[9999] bg-[#071a32]/65 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setGenericModal(null)}>
          <div className="w-full max-w-[520px] bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#071d38]">{genericModal.title}</h3>
              <button type="button" onClick={() => setGenericModal(null)} className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold cursor-pointer">×</button>
            </div>
            <div className="p-5">{genericModal.content}</div>
            <div className="px-5 py-3 border-t border-slate-100 flex justify-end">
              <button type="button" className="zd-btn" onClick={() => setGenericModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Replacement Modal */}
      {replaceModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-[#071a32]/65 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setReplaceModalOpen(false)}>
          <div className="w-full max-w-[500px] bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#071d38]">Request Staff Replacement</h3>
              <button type="button" onClick={() => setReplaceModalOpen(false)} className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold cursor-pointer">×</button>
            </div>
            <div className="p-5 space-y-3">
              <div className="zd-notice">Replacement availability depends on your active package balance and validity.</div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Staff / Role</label>
                <input className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={replaceStaffVal} onChange={(e) => setReplaceStaffVal(e.target.value)} placeholder="e.g. Rahul Kumar - Home Cook" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Reason</label>
                <select className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={replaceReason} onChange={(e) => setReplaceReason(e.target.value)}>
                  <option>Staff requested to leave</option>
                  <option>Performance not satisfactory</option>
                  <option>Staff not suitable for requirement</option>
                  <option>Attendance / punctuality issue</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Additional Details</label>
                <textarea rows={3} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs" value={replaceNotes} onChange={(e) => setReplaceNotes(e.target.value)} placeholder="Describe your concern..." />
              </div>
            </div>
            <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
              <button type="button" className="zd-btn" onClick={() => setReplaceModalOpen(false)}>Cancel</button>
              <button type="button" className="zd-btn primary" disabled={replaceSubmitting} onClick={handleCreateReplacement}>
                {replaceSubmitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Trial Modal */}
      {trialModalApp && (
        <div className="fixed inset-0 z-[9999] bg-[#071a32]/65 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setTrialModalApp(null)}>
          <div className="w-full max-w-[480px] bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#071d38]">Schedule Trial · {trialModalApp.candidate?.name}</h3>
              <button type="button" onClick={() => setTrialModalApp(null)} className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold cursor-pointer">×</button>
            </div>
            <div className="p-5 space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Trial Date *</label>
                <input type="date" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={trialDate} onChange={(e) => setTrialDate(e.target.value)} />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Trial Time *</label>
                <input type="time" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={trialTime} onChange={(e) => setTrialTime(e.target.value)} />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Trial Location *</label>
                <input className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={trialLocation} onChange={(e) => setTrialLocation(e.target.value)} placeholder="Enter trial address" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Instructions (Optional)</label>
                <textarea rows={2} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs" value={trialNotes} onChange={(e) => setTrialNotes(e.target.value)} />
              </div>
            </div>
            <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
              <button type="button" className="zd-btn" onClick={() => setTrialModalApp(null)}>Cancel</button>
              <button type="button" className="zd-btn primary" onClick={handleScheduleTrialSubmit}>Confirm Trial Schedule</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {editProfileOpen && (
        <div className="fixed inset-0 z-[9999] bg-[#071a32]/65 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setEditProfileOpen(false)}>
          <div className="w-full max-w-[480px] bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#071d38]">Edit Profile</h3>
              <button type="button" onClick={() => setEditProfileOpen(false)} className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold cursor-pointer">×</button>
            </div>
            <div className="p-5 space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Full Name</label>
                <input className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={editName} onChange={(e) => setEditName(e.target.value)} />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Email Address</label>
                <input className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">City</label>
                <input className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs" value={editCity} onChange={(e) => setEditCity(e.target.value)} />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Default Address</label>
                <textarea rows={2} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs" value={editAddress} onChange={(e) => setEditAddress(e.target.value)} />
              </div>
            </div>
            <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
              <button type="button" className="zd-btn" onClick={() => setEditProfileOpen(false)}>Cancel</button>
              <button type="button" className="zd-btn primary" onClick={handleSaveProfile}>Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Support Modal */}
      {supportModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-[#071a32]/65 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setSupportModalOpen(false)}>
          <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#071d38]">Contact Zomocook Support</h3>
              <button type="button" onClick={() => setSupportModalOpen(false)} className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold cursor-pointer">×</button>
            </div>
            <div className="p-5">
              <div className="zd-data-grid">
                <div className="zd-data-item"><span>Phone</span><strong>+91 95198 08734</strong></div>
                <div className="zd-data-item"><span>Email</span><strong>zomocookhelp@gmail.com</strong></div>
                <div className="zd-data-item"><span>Working Hours</span><strong>Mon–Sat, 9 AM–7 PM</strong></div>
                <div className="zd-data-item"><span>Service Coverage</span><strong>PAN India</strong></div>
              </div>
            </div>
            <div className="px-5 py-3 border-t border-slate-100 flex justify-end">
              <button type="button" className="zd-btn" onClick={() => setSupportModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* New Booking Modal */}
      <HotelStaffHiringModal
        isOpen={newBookingOpen}
        onClose={() => {
          setNewBookingOpen(false);
          if (token) loadDashboardData(token);
        }}
      />
    </div>
  );
}
