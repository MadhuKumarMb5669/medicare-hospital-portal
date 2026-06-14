import React from 'react';
import { AuthForm } from '../components/AuthForm';

export function AdminLogin() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <AuthForm defaultRole="doctor" />
    </div>
  );
}
