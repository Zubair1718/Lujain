import { Suspense } from "react";
import WomenswearView from "@/components/WomenswearView";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-[13px] uppercase tracking-[0.25em] text-black">
          LUJAIN DUBAI
        </div>
      }
    >
      <WomenswearView />
    </Suspense>
  );
}
