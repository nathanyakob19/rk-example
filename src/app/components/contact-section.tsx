import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useState } from 'react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 bg-[#FAF8F5]" id="contact">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-[#3E3128] mb-4" style={{ fontWeight: 700 }}>
            Get In Touch
          </h2>
          <p className="font-['Inter'] text-lg text-[#3E3128]/70 max-w-2xl mx-auto">
            Ready to find your dream property? Contact us today for a personalized consultation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-[#3E3128] to-[#8A6A44] p-8 rounded-2xl shadow-2xl h-full">
              <h3 className="font-['Playfair_Display'] text-2xl text-white mb-8" style={{ fontWeight: 600 }}>
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-['Inter'] text-white mb-1" style={{ fontWeight: 500 }}>Phone</h4>
                    <p className="font-['Inter'] text-white/80">+1 (555) 123-4567</p>
                    <p className="font-['Inter'] text-white/80">+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-['Inter'] text-white mb-1" style={{ fontWeight: 500 }}>Email</h4>
                    <p className="font-['Inter'] text-white/80">info@rkrealtors.com</p>
                    <p className="font-['Inter'] text-white/80">sales@rkrealtors.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-['Inter'] text-white mb-1" style={{ fontWeight: 500 }}>Office Address</h4>
                    <p className="font-['Inter'] text-white/80">
                      123 Luxury Avenue<br />
                      Manhattan, NY 10022<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-['Inter'] text-white mb-1" style={{ fontWeight: 500 }}>WhatsApp</h4>
                    <Button className="mt-2 bg-green-500 hover:bg-green-600 text-white font-['Inter']">
                      Chat on WhatsApp
                    </Button>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="mt-8 pt-8 border-t border-white/20">
                <h4 className="font-['Inter'] text-white mb-4" style={{ fontWeight: 500 }}>Office Hours</h4>
                <div className="space-y-2 font-['Inter'] text-white/80">
                  <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                  <p>Saturday: 10:00 AM - 5:00 PM</p>
                  <p>Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-2xl border border-[#E8DCCB]/30">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-['Inter'] text-[#3E3128] mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#F7F3EE] border-[#E8DCCB] rounded-lg focus:ring-2 focus:ring-[#8A6A44] font-['Inter']"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-['Inter'] text-[#3E3128] mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#F7F3EE] border-[#E8DCCB] rounded-lg focus:ring-2 focus:ring-[#8A6A44] font-['Inter']"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-['Inter'] text-[#3E3128] mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#F7F3EE] border-[#E8DCCB] rounded-lg focus:ring-2 focus:ring-[#8A6A44] font-['Inter']"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-['Inter'] text-[#3E3128] mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-[#F7F3EE] border-[#E8DCCB] rounded-lg focus:ring-2 focus:ring-[#8A6A44] font-['Inter'] resize-none"
                    placeholder="Tell us about your property requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#8A6A44] hover:bg-[#A98357] text-white py-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-['Inter'] flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
