'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export default function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (!role) {
      router.push('/');
      return;
    }
    if (!allowedRoles.includes(role)) {
      if (role === 'Admin') router.push('/admin');
      else router.push('/user');
      return;
    }
    setAuthorized(true);
  }, [router, allowedRoles]);

  if (!authorized) return null;
  return <>{children}</>;
}