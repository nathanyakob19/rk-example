import { motion } from 'motion/react';
import { Home, Building2, TrendingUp, FileText, Scale, Briefcase } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: "Residential Properties",
    description: "Luxury homes, apartments, and condos in prime locations tailored to your lifestyle needs"
  },
  {
    icon: Building2,
    title: "Commercial Properties",
    description: "Office spaces, retail units, and commercial buildings for growing businesses"
  },
  {
    icon: TrendingUp,
    title: "Property Investment",
    description: "Strategic investment opportunities with high ROI potential and market growth"
  },
  {
    icon: FileText,
    title: "Property Valuation",
    description: "Accurate market assessments and professional appraisals for informed decisions"
  },
  {
    icon: Scale,
    title: "Legal Assistance",
    description: "Expert legal support for contracts, negotiations, and compliance matters"
  },
  {
    icon: Briefcase,
    title: "Property Management",
    description: "Comprehensive management services for rental properties and portfolios"
  }
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-[#3E3128] mb-4" style={{ fontWeight: 700 }}>
            Our Services
          </h2>
          <p className="font-['Inter'] text-lg text-[#3E3128]/70 max-w-2xl mx-auto">
            Comprehensive real estate solutions designed to meet all your property needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden border border-[#E8DCCB]/30"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#E8DCCB]/20 to-transparent rounded-bl-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#B89B72] to-[#8A6A44] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[#3E3128] mb-3" style={{ fontWeight: 600 }}>
                    {service.title}
                  </h3>
                  <p className="font-['Inter'] text-[#3E3128]/70">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
