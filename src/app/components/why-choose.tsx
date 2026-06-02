import { motion } from 'motion/react';
import { ShieldCheck, TrendingUp, Users, Zap, DollarSign, Clock } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Listings",
    description: "All properties thoroughly vetted and verified for authenticity and accuracy"
  },
  {
    icon: TrendingUp,
    title: "Market Expertise",
    description: "Deep knowledge of local markets and emerging real estate trends"
  },
  {
    icon: Users,
    title: "Trusted Guidance",
    description: "Expert advisors committed to your success throughout the journey"
  },
  {
    icon: Zap,
    title: "End-to-End Support",
    description: "Comprehensive assistance from property search to final closing"
  },
  {
    icon: DollarSign,
    title: "Investment Consulting",
    description: "Strategic insights to maximize your real estate investment returns"
  },
  {
    icon: Clock,
    title: "Fast Transactions",
    description: "Streamlined processes ensuring quick and efficient deal closures"
  }
];

export function WhyChoose() {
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
            Why Choose RK Realtors
          </h2>
          <p className="font-['Inter'] text-lg text-[#3E3128]/70 max-w-2xl mx-auto">
            Exceptional service and expertise that sets us apart in the luxury real estate market
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group border border-[#E8DCCB]/30"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#E8DCCB] to-[#B89B72] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-[#3E3128]" />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl text-[#3E3128] mb-3" style={{ fontWeight: 600 }}>
                  {feature.title}
                </h3>
                <p className="font-['Inter'] text-[#3E3128]/70">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
