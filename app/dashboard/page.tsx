'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="text-sm text-flowdesk-textGray font-semibold animate-pulse">
        Redireccionando al dashboard ejecutivo...
      </div>
    </div>
  );
}
