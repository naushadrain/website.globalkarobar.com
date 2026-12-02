import Image from "next/image";

const features = [
  {
    title: "Made in Nepal First",
    description: "Promote locally manufactured, quality products.",
    icon: "/images/nepal.jpg",
  },
  {
    title: "Verified Manufacturers",
    description:
      "Work directly with verified, trusted manufacturers and suppliers.",
    icon: "/images/verified.jpg",
  },
  {
    title: "Direct Supplier Pricing",
    description:
      "Get competitive, wholesale prices directly from source.",
    icon: "/images/truck.jpg",
  },
  {
    title: "Secure Payments",
    description:
      "Trusted platform with secure and reliable transactions.",
    icon: "/images/secure.png",
  },
];

export default function WhySection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-14">
      {/* HEADER */}
      <h2 className="text-2xl font-semibold text-blue-700 mb-8">
        Why Global Karobar?
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition"
          >
            {/* ICON */}
            <div className="w-12 h-12 relative mb-4">
              <Image
                src={item.icon}
                alt={item.title}
                fill
                className="object-contain"
              />
            </div>

            {/* TITLE */}
            <h3 className="font-semibold text-gray-900 text-lg mb-2">
              {item.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
