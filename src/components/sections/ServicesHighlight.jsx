import ServiceCard from "../ui/ServiceCard";

export default function ServicesHighlight({ services }) {
  return (
    <div className="bg-light-bg dark:bg-dark-bg py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            At Your Service
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            From bespoke creations to timeless restorations, our expertise is
            at your disposal.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
}