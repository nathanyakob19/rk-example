import { motion } from 'motion/react';
import { Mail, Phone, Linkedin } from 'lucide-react';

export function TeamsSection() {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
      bio: '15+ years of experience in luxury real estate',
      email: 'rajesh@rkrealtors.com',
      phone: '+91 98765 43210',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Sales',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
      bio: 'Specialist in premium residential properties',
      email: 'priya@rkrealtors.com',
      phone: '+91 98765 43211',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Arjun Mehta',
      role: 'Commercial Properties Expert',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
      bio: 'Leading commercial real estate transactions',
      email: 'arjun@rkrealtors.com',
      phone: '+91 98765 43212',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Ananya Desai',
      role: 'Property Consultant',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
      bio: 'Expert in investment properties and rentals',
      email: 'ananya@rkrealtors.com',
      phone: '+91 98765 43213',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Vikram Singh',
      role: 'Legal Advisor',
      image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop',
      bio: 'Ensuring smooth property transactions',
      email: 'vikram@rkrealtors.com',
      phone: '+91 98765 43214',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Sneha Patel',
      role: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop',
      bio: 'Strategic marketing for luxury properties',
      email: 'sneha@rkrealtors.com',
      phone: '+91 98765 43215',
      linkedin: 'https://linkedin.com'
    }
  ];

  return (
    <section className="relative py-24 bg-[#FAF8F5] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #B89B72 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#3E3128] mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-[#8A6A44] text-lg max-w-2xl mx-auto">
            Dedicated professionals committed to finding your perfect property
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden">
                <motion.img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  whileHover={{ scale: 1.05 }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3E3128]/80 via-[#3E3128]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Social Links - Appear on Hover */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <a
                    href={`mailto:${member.email}`}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-[#B89B72] hover:text-white transition-colors duration-300"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-[#B89B72] hover:text-white transition-colors duration-300"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-[#B89B72] hover:text-white transition-colors duration-300"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-2xl text-[#3E3128] mb-2 group-hover:text-[#8A6A44] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-[#B89B72] font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-[#8A6A44] text-sm leading-relaxed">
                  {member.bio}
                </p>

                {/* Bottom Accent Line */}
                <div className="mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#B89B72] to-[#8A6A44] transition-all duration-500" />
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#E8DCCB] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-[#E8DCCB]/30 to-[#B89B72]/30 backdrop-blur-sm rounded-2xl px-8 py-6 border border-[#E8DCCB]/50">
            <p className="text-[#3E3128] text-lg mb-4">
              Ready to work with the best in the business?
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-gradient-to-r from-[#8A6A44] to-[#B89B72] text-white rounded-xl
                hover:shadow-lg hover:shadow-[#8A6A44]/30 transition-all duration-300 hover:-translate-y-1"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
