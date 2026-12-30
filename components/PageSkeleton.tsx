'use client';

type SkeletonVariant =
  | 'home'
  | 'projects'
  | 'services'
  | 'about'
  | 'blog'
  | 'contact';

function HeaderSkeleton() {
  return (
    <div className="border-b border-[#eceae4] bg-white/95">
      <div className="editorial-wrap flex h-[74px] items-center justify-between">
        <div className="h-6 w-28 animate-pulse rounded-md bg-[#e5e3de]" />
        <div className="hidden items-center gap-7 md:flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-3.5 w-14 animate-pulse rounded-full bg-[#efede8]"
            />
          ))}
        </div>
        <div className="h-10 w-28 animate-pulse rounded-full bg-[#121211]/10" />
      </div>
    </div>
  );
}

function SubpageHeaderSkeleton() {
  return (
    <section className="bg-dot-grid border-b border-[#e5e3de] pb-12 pt-4 md:pb-14">
      <div className="h-3 w-44 animate-pulse rounded-full bg-[#f36a21]/25" />
      <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          <div className="h-14 w-full max-w-xl animate-pulse rounded-[12px] bg-[#efede8]" />
          <div className="h-14 w-4/5 max-w-md animate-pulse rounded-[12px] bg-[#efede8]" />
        </div>
        <div className="space-y-2.5">
          <div className="h-4 w-full animate-pulse rounded-md bg-[#efede8]" />
          <div className="h-4 w-5/6 animate-pulse rounded-md bg-[#efede8]" />
        </div>
      </div>
    </section>
  );
}

export default function PageSkeleton({
  variant = 'home',
}: {
  variant?: SkeletonVariant;
}) {
  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <HeaderSkeleton />

      {variant === 'home' && (
        <>
          <section className="bg-dot-grid pt-8 pb-10 md:pt-10 md:pb-14">
            <div className="editorial-wrap">
              <div className="space-y-2">
                <div className="h-16 w-3/5 animate-pulse rounded-[12px] bg-[#efede8] md:h-24" />
                <div className="flex justify-between gap-4 sm:pl-[12%]">
                  <div className="h-16 w-2/5 animate-pulse rounded-[12px] bg-[#efede8] md:h-24" />
                  <div className="h-16 w-1/3 animate-pulse rounded-[12px] bg-[#efede8] md:h-24" />
                </div>
              </div>

              <div className="mt-4 grid items-center gap-6 md:grid-cols-[240px_1fr_260px]">
                <div className="hidden space-y-2 md:block">
                  <div className="h-4 w-44 animate-pulse rounded-md bg-[#efede8]" />
                  <div className="h-4 w-36 animate-pulse rounded-md bg-[#efede8]" />
                </div>
                <div className="mx-auto aspect-[4/4.2] w-full max-w-[460px] animate-pulse rounded-[24px] bg-[#f1f0ed]" />
                <div className="flex justify-end gap-2.5">
                  <div className="h-11 w-32 animate-pulse rounded-full bg-[#121211]/10" />
                  <div className="h-11 w-28 animate-pulse rounded-full bg-[#efede8]" />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-[1.35fr_1fr_1fr]">
                <div className="h-[112px] animate-pulse rounded-[16px] bg-[#121211]/90 p-3" />
                <div className="h-[112px] animate-pulse rounded-[16px] bg-[#efede8]" />
                <div className="h-[112px] animate-pulse rounded-[16px] bg-[#efede8]" />
              </div>
            </div>
          </section>

          <div className="editorial-wrap py-16">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-4">
                <div className="h-8 w-3/4 animate-pulse rounded-md bg-[#efede8]" />
                <div className="aspect-square w-full animate-pulse rounded-[16px] bg-[#f1f0ed]" />
              </div>
              <div className="aspect-[3/3.9] w-full animate-pulse rounded-[16px] bg-[#f1f0ed]" />
              <div className="aspect-[3/3.6] w-full animate-pulse rounded-[16px] bg-[#f1f0ed] lg:mt-10" />
              <div className="aspect-[3/3.9] w-full animate-pulse rounded-[16px] bg-[#f1f0ed]" />
            </div>
          </div>
        </>
      )}

      {variant === 'projects' && (
        <main className="editorial-wrap pt-8 pb-16">
          <SubpageHeaderSkeleton />

          {/* Terracotta SK Tour Showcase Skeleton */}
          <div className="my-12 rounded-[18px] bg-[#a83e16] p-4 sm:p-8">
            <div className="rounded-[14px] bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="h-3 w-40 animate-pulse rounded-full bg-[#f36a21]/25" />
                  <div className="h-7 w-72 animate-pulse rounded-md bg-[#efede8]" />
                </div>
                <div className="h-10 w-32 animate-pulse rounded-full bg-[#121211]/10" />
              </div>
              <div className="rounded-[12px] bg-[#fcf8f3] p-6">
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-3 py-6">
                    <div className="h-3 w-40 animate-pulse rounded-full bg-[#f36a21]/25" />
                    <div className="h-10 w-4/5 animate-pulse rounded-md bg-[#e5e3de]" />
                    <div className="h-4 w-full animate-pulse rounded-md bg-[#e5e3de]" />
                  </div>
                  <div className="h-64 w-full animate-pulse rounded-[16px] bg-[#e5e3de]" />
                </div>
              </div>
            </div>
          </div>

          {/* Brands in Motion 3-col Skeleton */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-[16px] border border-[#dcd9d3] bg-[#f7f6f3] p-4"
              >
                <div className="aspect-[16/10] w-full rounded-[12px] bg-[#e5e3de]" />
                <div className="mt-4 h-3 w-24 rounded-full bg-[#f36a21]/25" />
                <div className="mt-2 h-6 w-2/3 rounded-md bg-[#e5e3de]" />
                <div className="mt-2 h-4 w-full rounded-md bg-[#e5e3de]" />
              </div>
            ))}
          </div>
        </main>
      )}

      {variant === 'services' && (
        <main className="editorial-wrap pt-8 pb-16">
          <SubpageHeaderSkeleton />
          <div className="py-14">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex h-[340px] animate-pulse flex-col justify-between rounded-[14px] bg-[#f1f0ed] p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-20 rounded-full bg-[#e5e3de]" />
                    <div className="h-6 w-6 rounded-full bg-[#f36a21]/25" />
                  </div>
                  <div className="space-y-2.5">
                    <div className="h-6 w-3/4 rounded-md bg-[#e5e3de]" />
                    <div className="h-3.5 w-full rounded-md bg-[#e5e3de]" />
                  </div>
                  <div className="h-32 w-full rounded-[10px] bg-[#e5e3de]" />
                </div>
              ))}
            </div>
          </div>
          <div className="editorial-dark-band px-6 py-12 md:px-10">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-36 animate-pulse rounded-[14px] border border-[#2f2f2c] bg-[#1a1a18] p-6"
                />
              ))}
            </div>
          </div>
        </main>
      )}

      {variant === 'about' && (
        <main className="editorial-wrap pt-8 pb-16">
          <SubpageHeaderSkeleton />
          <div className="mt-8 grid gap-4 md:grid-cols-[1.4fr_1fr]">
            <div className="aspect-[16/10] w-full animate-pulse rounded-[16px] bg-[#f1f0ed]" />
            <div className="aspect-[4/3.6] w-full animate-pulse rounded-[16px] bg-[#f1f0ed]" />
          </div>
          <div className="editorial-dark-band mt-12 px-6 py-12 md:px-10">
            <div className="grid gap-5 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-44 animate-pulse rounded-[14px] border border-[#2f2f2c] bg-[#1a1a18] p-6"
                />
              ))}
            </div>
          </div>
        </main>
      )}

      {variant === 'blog' && (
        <main className="editorial-wrap pt-8 pb-16">
          <SubpageHeaderSkeleton />
          <div className="py-12 grid gap-6 md:grid-cols-2">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-[16px] border border-[#dcd9d3] bg-white p-5"
              >
                <div className="h-56 w-full rounded-[12px] bg-[#f1f0ed]" />
                <div className="mt-5 h-3 w-32 rounded-full bg-[#f36a21]/25" />
                <div className="mt-3 h-7 w-4/5 rounded-md bg-[#efede8]" />
                <div className="mt-3 h-4 w-full rounded-md bg-[#efede8]" />
              </div>
            ))}
          </div>
        </main>
      )}

      {variant === 'contact' && (
        <main className="editorial-wrap pt-8 pb-16 space-y-10">
          <div className="editorial-dark-band px-6 py-12 md:px-12">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-4">
                <div className="h-3 w-44 animate-pulse rounded-full bg-[#f36a21]/40" />
                <div className="h-14 w-4/5 animate-pulse rounded-[10px] bg-[#1f1f1d]" />
                <div className="h-4 w-2/3 animate-pulse rounded-md bg-[#1f1f1d]" />
              </div>
              <div className="h-44 animate-pulse rounded-[14px] border border-[#2f2f2c] bg-[#1a1a18]" />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-[14px] bg-[#f1f0ed]"
              />
            ))}
          </div>
          <div className="grid gap-6 rounded-[16px] border border-[#dcd9d3] p-6 lg:grid-cols-12">
            <div className="h-72 animate-pulse rounded-[14px] bg-[#f1f0ed] lg:col-span-4" />
            <div className="h-72 animate-pulse rounded-[14px] bg-[#121211] lg:col-span-8" />
          </div>
        </main>
      )}
    </div>
  );
}
