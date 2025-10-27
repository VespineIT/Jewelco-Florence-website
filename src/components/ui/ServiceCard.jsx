import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { FaArrowRight } from "react-icons/fa";

export default function ServiceCard({ service }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl shadow-soft dark:shadow-soft-dark bg-white dark:bg-gray-900/50">
      <div className="relative h-56 w-full">
        <Image
          src={service.image}
          alt={service.title}
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold font-display">{service.title}</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {service.description}
          </p>
        </div>
        <div className="mt-6">
          <Button
            as={Link}
            href="/booking"
            variant="secondary"
            className="w-full"
          >
            Book Consultation <FaArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}