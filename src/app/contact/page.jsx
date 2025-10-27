import { getSettings } from "@/lib/data";
import ContactForm from "@/components/forms/ContactForm";
import Meta from "@/components/ui/Meta";
import { FaPhone, FaEnvelope, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { FaInstagram, FaPinterest, FaFacebook } from "react-icons/fa6";

export default function ContactPage() {
  const settings = getSettings();
  const { shopInfo } = settings;

  const socialIcons = {
    instagram: <FaInstagram />,
    pinterest: <FaPinterest />,
    facebook: <FaFacebook />,
  };

  return (
    <>
      <Meta
        title="Contact Us - Jewelco Florence"
        description="Get in touch with Jewelco Florence. Visit our showroom, call us, or send an inquiry."
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-base font-semibold leading-7 text-accent">
            Get in Touch
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
            Contact Us
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300">
            We are here to assist you with any inquiries. Whether you have a
            question about a piece, a service, or an order, please
            don&apos;t hesitate to reach out.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="w-full">
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="w-full p-8 rounded-2xl bg-gray-50 dark:bg-gray-900/50 shadow-soft dark:shadow-soft-dark">
            <h2 className="text-2xl font-bold mb-6">Visit Our Showroom</h2>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="flex items-start">
                <FaMapMarkerAlt className="h-5 w-5 mr-3 mt-1 text-accent flex-shrink-0" />
                <span>{shopInfo.address}</span>
              </p>
              <p className="flex items-center">
                <FaPhone className="h-5 w-5 mr-3 text-accent" />
                <span>{shopInfo.phone}</span>
              </p>
              <p className="flex items-center">
                <FaEnvelope className="h-5 w-5 mr-3 text-accent" />
                <span>{shopInfo.email}</span>
              </p>
            </div>

            <h3 className="text-xl font-bold mt-8 mb-4">Business Hours</h3>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p className="flex justify-between">
                <span>Weekdays:</span>
                <span>{shopInfo.hours.weekdays}</span>
              </p>
              <p className="flex justify-between">
                <span>Saturday:</span>
                <span>{shopInfo.hours.saturday}</span>
              </p>
              <p className="flex justify-between">
                <span>Sunday:</span>
                <span>{shopInfo.hours.sunday}</span>
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 h-64 w-full bg-gray-300 dark:bg-gray-700 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 dark:text-gray-400">
                [Map Placeholder]
              </span>
            </div>
            
            {/* Social Links */}
            <div className="flex justify-center space-x-6 mt-8">
              {Object.entries(shopInfo.social).map(([key, href]) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 dark:text-gray-400 hover:text-accent"
                  aria-label={`Jewelco Florence on ${key}`}
                >
                  <span className="text-2xl">{socialIcons[key]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}