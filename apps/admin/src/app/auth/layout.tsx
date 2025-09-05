'use client';

import ProtectedRoutesWrapper from '@/wrappers/providers/protected-routes-wrapper';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoutesWrapper isProtectedRoute={false}>
      {children}
    </ProtectedRoutesWrapper>
  );
}
