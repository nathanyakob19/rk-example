import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

const stats = [
  { value: 25, label: "Years Experience", suffix: "+" },
  { value: 1500, label: "Properties Sold", suffix: "+" },
  { value: 98, label: "Client Satisfaction", suffix: "%" }
];

function Counter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animationFrame = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('stats-counter');
    if (element) observer.observe(element);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      if (element) observer.unobserve(element);
    };
  }, [end, duration]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  return (
    <section className="py-20 bg-white" id="about">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1715593949273-09009558300a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZWFsJTIwZXN0YXRlJTIwb2ZmaWNlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzgwNDAxMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="RK Realtors Office"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E3128]/60 to-transparent" />
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#B89B72] rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-[#3E3128] mb-6" style={{ fontWeight: 700 }}>
              About RK Realtors
            </h2>
            <p className="font-['Inter'] text-lg text-[#3E3128]/70 mb-6">
              For over two decades, RK Realtors has been the premier choice for discerning clients seeking exceptional real estate opportunities. Our commitment to excellence and personalized service has established us as industry leaders in the luxury property market.
            </p>
            <p className="font-['Inter'] text-lg text-[#3E3128]/70 mb-8">
              We understand that buying or selling a property is one of life's most significant decisions. That's why our team of seasoned professionals dedicates itself to providing unparalleled expertise, market insights, and white-glove service throughout your real estate journey.
            </p>

            {/* Stats */}
            <div id="stats-counter" className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-['Playfair_Display'] text-4xl sm:text-5xl text-[#8A6A44] mb-2" style={{ fontWeight: 700 }}>
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="font-['Inter'] text-sm text-[#3E3128]/70">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
