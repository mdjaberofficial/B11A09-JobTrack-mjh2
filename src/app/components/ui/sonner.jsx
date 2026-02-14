"use client";

import React from 'react';
import { useTheme } from 'next-themes';
import { Toaster as SonnerToaster } from 'sonner';

export const Toaster = (props) => {
  const { theme = 'system' } = useTheme();
  return <SonnerToaster theme={theme} {...props} />;
};
