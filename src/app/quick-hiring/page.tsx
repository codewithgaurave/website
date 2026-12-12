'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import QuickHiringModal from '@/components/modals/QuickHiringModal';

function QuickHiringPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawFlow = searchParams.get('flow');
  const initialFlow =
    rawFlow === 'homecook' || rawFlow === 'commercial' ? rawFlow : 'selector';

  return (
    <QuickHiringModal
      isOpen={true}
      inlinePage={true}
      initialFlow={initialFlow}
      onClose={() => router.push('/')}
    />
  );
}

export default function QuickHiringPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#f4f7fc] text-[#172554] font-bold">
          Loading Quick Hiring...
        </div>
      }
    >
      <QuickHiringPageContent />
    </Suspense>
  );
}
