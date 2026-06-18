import { FiShield, FiTrendingUp, FiShoppingBag, FiSettings } from "react-icons/fi";

const services = [
  {
    name: "Bespoke Jewelry Design",
    description: "Work directly with our Swiss artisans to design your custom lab-grown diamond piece.",
    icon: FiShield,
    href: "/bespoke",
  },
  {
    name: "Investment Portfolio",
    description: "Track the value of your diamond investments and explore new investment opportunities.",
    icon: FiTrendingUp,
    href: "/services/portfolio",
  },
  {
    name: "Order History",
    description: "View your past purchases, track current orders, and download certificates.",
    icon: FiShoppingBag,
    href: "/services/orders",
  },
  {
    name: "Account Settings",
    description: "Manage your personal details, preferences, and security settings.",
    icon: FiSettings,
    href: "/services/settings",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-green-700 tracking-wide uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Client Portal</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Your Exclusive Services
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto" style={{ fontFamily: "'Lato', sans-serif" }}>
            Manage your bespoke orders, track your investments, and access personalized client services.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div key={service.name} className="pt-6">
                <div className="flow-root bg-white rounded-2xl px-6 pb-8 h-full shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-green-800 rounded-xl shadow-lg">
                        <service.icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-bold text-gray-900 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                      <a href={service.href} className="focus:outline-none">
                        <span className="absolute inset-0" aria-hidden="true" />
                        {service.name}
                      </a>
                    </h3>
                    <p className="mt-5 text-sm text-gray-500" style={{ fontFamily: "'Lato', sans-serif" }}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
