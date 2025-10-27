import { FaSpinner } from "react-icons/fa";

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <FaSpinner className="h-16 w-16 animate-spin text-accent mx-auto" />
        <p className="mt-4 text-2xl font-display">Loading Jewelco Florence...</p>
      </div>
    </div>
  );
}