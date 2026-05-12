'use client';

import { ToastProvider } from '@/components/lib/Toast';
import Documentation from '@/components/Documentation';

export default function Home() {
  return (
    <ToastProvider>
      <Documentation />
    </ToastProvider>
  );
}