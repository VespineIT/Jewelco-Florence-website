import { FaSpinner } from "react-icons/fa";

export default function ProductLoading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <FaSpinner className="h-12 w-12 animate-spin text-accent mx-auto" />
        <p className="mt-4 text-lg">Loading Product Details...</p>
      </div>
    </div>
  );
}