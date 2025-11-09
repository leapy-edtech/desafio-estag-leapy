// Button to toggle sidebar visibility on mobile
"use client";

import Button from "./Button";

export interface SidebarToggleProps {
  onClick: () => void;
  isOpen: boolean;
}

export default function SidebarToggle({
  onClick,
  isOpen,
}: SidebarToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      className="lg:hidden"
      aria-label={isOpen ? "Fechar filtros" : "Abrir filtros"}
      aria-expanded={isOpen}
    >
      <svg
        className="h-4 w-4 transition-transform duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        {isOpen ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
            className="animate-scale-in"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        )}
      </svg>
      <span className="ml-2 hidden sm:inline">
        {isOpen ? "Fechar" : "Filtros"}
      </span>
    </Button>
  );
}

