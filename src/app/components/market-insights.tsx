import { motion } from 'motion/react';
import { TrendingUp, ArrowUpRight, MapPin, DollarSign } from 'lucide-react';
import { Button } from './ui/button';

const insights = [
  {
    title: "Manhattan Market Surge",
    location: "Manhattan, NY",
    trend: "+12.5%",
    description: "Luxury condos in prime locations seeing unprecedented demand",
    trendUp: true
  },
  {
    title: "Beverly Hills Investment Hotspot",
    location: "Beverly Hills, CA",
    trend: "+8.3%",
    description: "High-end estates attracting international buyers and investors",
    trendUp: true
  },
  {
    title: "Miami Waterfront Boom",
    location: "Miami Beach, FL",
    trend: "+15.7%",
    description: "Beachfront properties commanding premium prices in Q2 2026",
    trendUp: true
  }
];

export function MarketInsights() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#3E3128] to-[#8A6A44] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B89B72]/10 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E8DCCB]/10 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-white mb-4" style={{ fontWeight: 700 }}>
            Market Insights
          </h2>
          <p className="font-['Inter'] text-lg text-white/90 max-w-2xl mx-auto">
            Stay ahead with the latest trends and opportunities in luxury real estate
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#B89B72] rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1 bg-green-500/20 px-3 py-1 rounded-full">
                  <ArrowUpRight className="w-4 h-4 text-green-400" />
                  <span className="font-['Inter'] text-sm text-green-400">{insight.trend}</span>
                </div>
              </div>

              <h3 className="font-['Playfair_Display'] text-xl text-white mb-2" style={{ fontWeight: 600 }}>
                {insight.title}
              </h3>

              <div className="flex items-center gap-2 text-white/70 mb-4">
                <MapPin className="w-4 h-4" />
                <span className="font-['Inter'] text-sm">{insight.location}</span>
              </div>

              <p className="font-['Inter'] text-white/80 text-sm">
                {insight.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button className="bg-white text-[#3E3128] hover:bg-[#F7F3EE] px-8 py-6 rounded-md transition-all duration-300 shadow-lg hover:shadow-xl font-['Inter']">
            View Full Market Report
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
