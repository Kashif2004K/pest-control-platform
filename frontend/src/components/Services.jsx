export default function Services() {
  const services = [
    {
      title: "Termite Control",
      description: "Advanced liquid barriers and baiting systems to eliminate colonies and safeguard building structures.",
      icon: "🐜",
    },
    {
      title: "Rodent Exclusion",
      description: "Complete tracking, trapping, and structural sealing to keep mice and rats out for good.",
      icon: "🐀",
    },
    {
      title: "Bed Bug Heat Treatment",
      description: "Thermal and eco-friendly chemical solutions designed to eliminate bed bugs in a single cycle.",
      icon: "🛏️",
    },
    {
      title: "Cockroach Cleanout",
      description: "Targeted gel baiting and growth regulators to wipe out deep-nested roach infestations.",
      icon: "🪳",
    }
  ];

  return (
    <section className="py-12 bg-white rounded-xl shadow-sm border border-gray-100 px-6 max-w-5xl mx-auto my-6">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
          Our Specializations
        </h2>
        <p className="mt-2 text-gray-600">
          Professional, safe, and automated targeted pest eradication for residential and commercial properties.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="p-5 border border-gray-100 rounded-lg bg-gray-50 hover:shadow-md transition duration-200 text-center"
          >
            <div className="text-4xl mb-3">{service.icon}</div>
            <h3 className="font-semibold text-lg text-gray-800 mb-2">{service.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}