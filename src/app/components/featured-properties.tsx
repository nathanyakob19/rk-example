import { motion } from 'motion/react';
import { MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { Button } from './ui/button';

const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1564078516393-cf04bd966897?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjBpbnRlcmlvciUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzgwNDAxMjE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Luxury Manhattan Penthouse",
    price: "$4,850,000",
    location: "Manhattan, New York",
    beds: 4,
    baths: 3.5,
    area: "3,500 sq ft"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMHBvb2x8ZW58MXx8fHwxNzgwMzQ2NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Modern Villa with Pool",
    price: "$3,200,000",
    location: "Beverly Hills, CA",
    beds: 5,
    baths: 4,
    area: "4,200 sq ft"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBiZWRyb29tfGVufDF8fHx8MTc4MDQwMTIxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Elegant Luxury Apartment",
    price: "$2,750,000",
    location: "Miami Beach, FL",
    beds: 3,
    baths: 2.5,
    area: "2,800 sq ft"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1528913775512-624d24b27b96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaGZyb250JTIwbHV4dXJ5JTIwcHJvcGVydHl8ZW58MXx8fHwxNzgwMzI4Mzk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Beachfront Paradise Estate",
    price: "$6,500,000",
    location: "Malibu, CA",
    beds: 6,
    baths: 5,
    area: "5,500 sq ft"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1779700210487-a01758a3c55a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVjdXRpdmUlMjBvZmZpY2UlMjBidWlsZGluZyUyMGNvbW1lcmNpYWx8ZW58MXx8fHwxNzgwNDAxMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Premium Commercial Building",
    price: "$12,800,000",
    location: "Downtown Chicago, IL",
    beds: null,
    baths: null,
    area: "15,000 sq ft"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBtYW5zaW9uJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzgwNDAxMjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Stunning Modern Mansion",
    price: "$8,950,000",
    location: "Greenwich, CT",
    beds: 7,
    baths: 6.5,
    area: "8,200 sq ft"
  }
];

export function FeaturedProperties() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-[#3E3128] mb-4" style={{ fontWeight: 700 }}>
            Featured Properties
          </h2>
          <p className="font-['Inter'] text-lg text-[#3E3128]/70 max-w-2xl mx-auto">
            Explore our handpicked selection of premium properties in the most sought-after locations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-[#E8DCCB]/30"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-[#8A6A44] text-white px-4 py-2 rounded-full font-['Inter'] shadow-lg">
                  {property.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-xl text-[#3E3128] mb-2" style={{ fontWeight: 600 }}>
                  {property.title}
                </h3>
                
                <div className="flex items-center gap-2 text-[#3E3128]/70 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="font-['Inter'] text-sm">{property.location}</span>
                </div>

                {/* Property Details */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#E8DCCB]">
                  {property.beds && (
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-[#8A6A44]" />
                      <span className="font-['Inter'] text-sm text-[#3E3128]">{property.beds} Beds</span>
                    </div>
                  )}
                  {property.baths && (
                    <div className="flex items-center gap-2">
                      <Bath className="w-4 h-4 text-[#8A6A44]" />
                      <span className="font-['Inter'] text-sm text-[#3E3128]">{property.baths} Baths</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Maximize className="w-4 h-4 text-[#8A6A44]" />
                    <span className="font-['Inter'] text-sm text-[#3E3128]">{property.area}</span>
                  </div>
                </div>

                <Button className="w-full bg-[#E8DCCB] hover:bg-[#8A6A44] text-[#3E3128] hover:text-white transition-all duration-300 font-['Inter']">
                  View Details
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
