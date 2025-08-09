"use client";
import { useEffect } from "react";

export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => {
    console.log(`${error}`);
  }, [error]);
  return (
    <div className="flex items-center justify-end h-screen">
      <div className="text-2xl text-red-600">Error Fetching Data</div>
    </div>
  );
}
