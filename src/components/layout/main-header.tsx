import * as React from 'react';
import { BackButton } from './back-button';

type MainHeaderProps = {
  title: string;
  children?: React.ReactNode;
};

export function MainHeader({ title, children }: MainHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <BackButton />
      <h1 className="text-lg font-semibold">{title}</h1>
      <div className="ml-auto">{children}</div>
    </header>
  );
}
