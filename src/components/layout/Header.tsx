import React from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function Header({ title, subtitle, action }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6 px-4 md:px-8 shadow-lg">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">{title}</h1>
            {subtitle && <p className="text-purple-100 text-sm md:text-base">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      </div>
    </header>
  );
}

