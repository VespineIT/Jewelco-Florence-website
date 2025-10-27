import { FaStar } from "react-icons/fa";

export default function Testimonials({ testimonials }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900/50 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Words From Our Clients
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex flex-col items-center text-center p-8 bg-white dark:bg-dark-bg rounded-2xl shadow-soft dark:shadow-soft-dark"
            >
              <div className="flex text-gold-100">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="h-5 w-5" />
                ))}
              </div>
              <blockquote className="mt-6 text-lg font-medium leading-7 text-gray-800 dark:text-gray-200">
                <p>&ldquo;{testimonial.review}&rdquo;</p>
              </blockquote>
              <footer className="mt-6">
                <div className="font-semibold text-gray-900 dark:text-white">
                  - {testimonial.name}
                </div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}