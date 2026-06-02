import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Property Investor",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwcmVhbHRvcnxlbnwxfHx8fDE3ODA0MDEyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5,
    text: "RK Realtors helped me find the perfect investment property. Their market knowledge and professional guidance were invaluable. Highly recommended for serious investors!"
  },
  {
    name: "Michael Chen",
    role: "Homeowner",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1hbiUyMHN1aXR8ZW58MXx8fHwxNzgwNDAxMjE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5,
    text: "Exceptional service from start to finish. The team at RK Realtors made buying our dream home a seamless experience. Their attention to detail is unmatched."
  },
  {
    name: "Emily Wang",
    role: "Business Owner",
    image: "https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMGJ1c2luZXNzJTIwd29tYW58ZW58MXx8fHwxNzgwNDAxMjE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5,
    text: "Finding the right commercial space for my business was challenging until I partnered with RK Realtors. They understood my needs perfectly and delivered beyond expectations."
  }
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-[#3E3128] mb-4" style={{ fontWeight: 700 }}>
            Client Testimonials
          </h2>
          <p className="font-['Inter'] text-lg text-[#3E3128]/70 max-w-2xl mx-auto">
            Hear what our satisfied clients have to say about their experience with RK Realtors
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Main Testimonial */}
          <motion.div
            key={activeIndex}
            className="bg-gradient-to-br from-[#FAF8F5] to-[#F7F3EE] p-8 sm:p-12 rounded-2xl shadow-2xl mb-8 relative overflow-hidden border border-[#E8DCCB]/50"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote className="w-32 h-32 text-[#8A6A44]" />
            </div>

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#B89B72] text-[#B89B72]" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="font-['Inter'] text-xl text-[#3E3128] mb-8 italic leading-relaxed">
                "{testimonials[activeIndex].text}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div>
                  <h4 className="font-['Playfair_Display'] text-lg text-[#3E3128]" style={{ fontWeight: 600 }}>
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="font-['Inter'] text-sm text-[#3E3128]/70">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Thumbnails */}
          <div className="flex justify-center gap-4">
            {testimonials.map((testimonial, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`relative rounded-full overflow-hidden transition-all duration-300 ${
                  index === activeIndex
                    ? 'ring-4 ring-[#8A6A44] scale-110'
                    : 'opacity-50 hover:opacity-100'
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
