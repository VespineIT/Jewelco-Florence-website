import { getServices } from "@/lib/data";
import BookingForm from "@/components/forms/BookingForm";
import Meta from "@/components/ui/Meta";

export default function BookingPage() {
  const services = getServices();

  return (
    <>
      <Meta
        title="Book a Consultation - Jewelco Florence"
        description="Schedule a private consultation for custom design, repairs, or appraisals."
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-base font-semibold leading-7 text-accent">
            Personal Service
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
            Book a Consultation
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300">
            We invite you to our showroom for a private, no-obligation
            consultation. Whether you are seeking a custom piece, an
            appraisal, or a special viewing, our team is at your service.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mt-16 sm:mt-20">
          <BookingForm services={services} />
        </div>
      </div>
    </>
  );
}