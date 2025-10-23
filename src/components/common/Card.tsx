import React from 'react';

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, onClick, className = '', hoverable = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`card ${hoverable ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

