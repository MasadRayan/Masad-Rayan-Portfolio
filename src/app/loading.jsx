import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const LoadingScreen = () => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading portfolio"
      className="min-h-screen w-full bg-black text-white"
    >
      {/* Navbar Skeleton */}
      <div className="sticky top-0 z-50 border-b border-white/10 bg-black/85 px-3 md:px-10">
        <div className="flex items-center justify-between py-5">
          <Skeleton className="h-7 w-32 rounded-lg" />

          <div className="hidden md:flex items-center gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-20 rounded-full" />
            ))}
          </div>

          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        {/* Hero Section Skeleton */}
        <section className="flex min-h-[78vh] flex-col items-center justify-center gap-12 py-12 md:flex-row md:gap-20">
          <div className="flex w-full max-w-md flex-col items-center gap-3 md:items-start">
            <Skeleton className="h-12 w-72 sm:w-80 rounded-lg" />
            <Skeleton className="h-8 w-60 rounded-lg" />
            <Skeleton className="h-8 w-64 rounded-lg" />
            <Skeleton className="h-8 w-36 rounded-lg" />
            <Skeleton className="h-8 w-48 rounded-lg" />
          </div>

          <div className="w-80 rounded-2xl border border-white/10 bg-neutral-950 p-4">
            <Skeleton className="aspect-3/4 w-full rounded-2xl" />
            <div className="mt-4 px-2 pb-2">
              <Skeleton className="h-6 w-32 rounded-md" />
            </div>
          </div>
        </section>

        {/* About Me Skeleton */}
        <section className="mb-24 px-2">
          <div className="mb-10 flex justify-center">
            <Skeleton className="h-12 w-56 rounded-xl" />
          </div>

          <div className="rounded-4xl border border-white/10 bg-neutral-950/90 p-8 md:p-12 space-y-8">
            <div className="space-y-3">
              <Skeleton className="h-9 w-3/4 rounded-lg" />
              <Skeleton className="h-5 w-full max-w-2xl rounded-md" />
              <Skeleton className="h-5 w-5/6 max-w-xl rounded-md" />
              <Skeleton className="h-5 w-2/3 max-w-lg rounded-md" />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-neutral-900/60 p-6 space-y-3"
                >
                  <Skeleton className="h-6 w-6 rounded-md" />
                  <Skeleton className="h-5 w-36 rounded-md" />
                  <Skeleton className="h-4 w-full rounded-md" />
                  <Skeleton className="h-4 w-4/5 rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills 4-Column Skeleton */}
        <section className="mb-24 px-2">
          <div className="mb-10 flex justify-center">
            <Skeleton className="h-12 w-72 rounded-xl" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-neutral-950/90 p-6 space-y-5"
              >
                <Skeleton className="h-1 w-12 rounded-full" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-11 w-11 rounded-xl" />
                    <Skeleton className="h-6 w-24 rounded-md" />
                  </div>
                  <Skeleton className="h-5 w-8 rounded-full" />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {Array.from({ length: 6 }).map((__, j) => (
                    <Skeleton key={j} className="h-20 w-full rounded-xl" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Bento Grid Skeleton */}
        <section className="mb-20 px-2">
          <div className="mb-8 flex justify-center">
            <Skeleton className="h-12 w-48 rounded-xl" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {[
              "lg:col-span-5",
              "lg:col-span-7",
              "lg:col-span-7",
              "lg:col-span-5",
            ].map((span, i) => (
              <div
                key={i}
                className={`${span} flex flex-col rounded-xl border border-white/15 bg-neutral-950 p-6 lg:h-[500px]`}
              >
                <Skeleton className="h-7 w-2/3 rounded-md" />
                <Skeleton className="mt-4 h-60 w-full rounded-xl" />
                <div className="mt-5 flex-1 space-y-2">
                  <Skeleton className="h-4 w-full rounded-md" />
                  <Skeleton className="h-4 w-5/6 rounded-md" />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {Array.from({ length: 5 }).map((__, j) => (
                    <Skeleton key={j} className="h-6 w-16 rounded-full" />
                  ))}
                </div>
                <div className="mt-6 flex gap-2">
                  <Skeleton className="h-9 w-28 rounded-lg" />
                  <Skeleton className="h-9 w-24 rounded-lg" />
                  <Skeleton className="h-9 w-20 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoadingScreen;
