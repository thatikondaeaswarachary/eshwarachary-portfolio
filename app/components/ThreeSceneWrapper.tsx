"use client";

import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("./ThreeScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-32 h-32 rounded-full border border-[#272727] animate-pulse" />
    </div>
  ),
});

export default function ThreeSceneWrapper() {
  return <ThreeScene />;
}
