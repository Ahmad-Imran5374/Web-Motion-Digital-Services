"use client";

import { Container } from "@/components/ui/Container";

export default function Error({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <Container className="flex min-h-[80svh] flex-col items-start justify-center pt-32">
      <h1 className="font-display text-4xl font-medium text-foreground">Something went wrong</h1>
      <p className="mt-3 max-w-md text-muted">An unexpected error occurred. Please try again.</p>
      <button
        type="button"
        onClick={() => unstable_retry()}
        className="bg-primary hover:bg-primary-hover mt-8 h-11 rounded-xl px-6 text-sm font-semibold text-on-primary"
      >
        Try again
      </button>
    </Container>
  );
}
