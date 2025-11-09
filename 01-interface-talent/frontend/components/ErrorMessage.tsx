// Reusable error message component
"use client";

import Button from "./Button";
import { cn } from "@/lib/utils";

export interface ErrorMessageProps {
  error: string | Error | null;
  onRetry?: () => void;
  className?: string;
  title?: string;
}

export default function ErrorMessage({
  error,
  onRetry,
  className,
  title = "Erro ao carregar dados",
}: ErrorMessageProps) {
  if (!error) return null;

  const errorMessage =
    error instanceof Error ? error.message : error;

  return (
    <div
      className={cn(
        "p-6 border border-destructive/50 bg-destructive/10 rounded-lg",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <svg
          className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div className="flex-1 space-y-2">
          <h3 className="font-semibold text-destructive">{title}</h3>
          <p className="text-sm text-muted-foreground">{errorMessage}</p>
          {onRetry && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="mt-3"
            >
              <svg
                className="h-4 w-4 mr-2 inline"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Tentar novamente
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

