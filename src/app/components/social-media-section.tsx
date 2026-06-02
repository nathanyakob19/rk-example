import { motion } from 'motion/react';
import { Facebook, Youtube, Linkedin, Instagram, MessageCircle } from 'lucide-react';

export function SocialMediaSection() {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://facebook.com',
      color: 'hover:bg-[#1877F2]',
      description: 'Follow us on Facebook'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: 'https://youtube.com',
      color: 'hover:bg-[#FF0000]',
      description: 'Subscribe to our channel'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://linkedin.com',
      color: 'hover:bg-[#0A66C2]',
      description: 'Connect on LinkedIn'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      href: 'https://wa.me/1234567890',
      color: 'hover:bg-[#25D366]',
      description: 'Chat on WhatsApp'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com',
      color: 'hover:bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]',
      description: 'Follow us on Instagram'
    }
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-[#FAF8F5] to-[#F7F3EE] overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#B89B72] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#8A6A44] rounded-full blur-3xl" />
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
            Connect With Us
          </h2>
          <p className="text-[#8A6A44] text-lg max-w-2xl mx-auto">
            Stay updated with our latest properties and real estate insights across all platforms
          </p>
        </motion.div>

        {/* Social Media Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative group bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg
                  border border-[#E8DCCB]/30 transition-all duration-300 ${social.color} hover:text-white
                  hover:shadow-2xl hover:border-transparent`}
              >
                {/* Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative flex flex-col items-center text-center space-y-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-[#E8DCCB]/20 to-[#B89B72]/10
                    group-hover:from-white/20 group-hover:to-white/10 transition-all duration-300">
                    <Icon className="w-8 h-8 text-[#8A6A44] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#3E3128] group-hover:text-white transition-colors duration-300">
                      {social.name}
                    </h3>
                    <p className="text-sm text-[#8A6A44] group-hover:text-white/90 transition-colors duration-300 mt-1">
                      {social.description}
                    </p>
                  </div>
                </div>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
              </motion.a>
            );
          })}
        </div>

        {/* CTA Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-[#8A6A44] text-base">
            Join our community and never miss an opportunity
          </p>
        </motion.div>
      </div>
    </section>
  );
}
