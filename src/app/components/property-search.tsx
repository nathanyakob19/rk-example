import { motion } from 'motion/react';
import { Search, MapPin, Home, DollarSign, Bed } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function PropertySearch() {
  return (
    <section className="py-16 bg-[#FAF8F5]" id="properties">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border border-[#E8DCCB]/30"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#3E3128] mb-6" style={{ fontWeight: 600 }}>
            Find Your Dream Property
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Location */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#F7F3EE] rounded-lg">
              <MapPin className="w-5 h-5 text-[#8A6A44]" />
              <Select>
                <SelectTrigger className="border-none bg-transparent font-['Inter']">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manhattan">Manhattan, NY</SelectItem>
                  <SelectItem value="beverly">Beverly Hills, CA</SelectItem>
                  <SelectItem value="miami">Miami Beach, FL</SelectItem>
                  <SelectItem value="chicago">Chicago, IL</SelectItem>
                  <SelectItem value="boston">Boston, MA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Property Type */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#F7F3EE] rounded-lg">
              <Home className="w-5 h-5 text-[#8A6A44]" />
              <Select>
                <SelectTrigger className="border-none bg-transparent font-['Inter']">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Budget */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#F7F3EE] rounded-lg">
              <DollarSign className="w-5 h-5 text-[#8A6A44]" />
              <Select>
                <SelectTrigger className="border-none bg-transparent font-['Inter']">
                  <SelectValue placeholder="Budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="500k">$0 - $500K</SelectItem>
                  <SelectItem value="1m">$500K - $1M</SelectItem>
                  <SelectItem value="2m">$1M - $2M</SelectItem>
                  <SelectItem value="5m">$2M - $5M</SelectItem>
                  <SelectItem value="5m+">$5M+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Bedrooms */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#F7F3EE] rounded-lg">
              <Bed className="w-5 h-5 text-[#8A6A44]" />
              <Select>
                <SelectTrigger className="border-none bg-transparent font-['Inter']">
                  <SelectValue placeholder="Bedrooms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Bed</SelectItem>
                  <SelectItem value="2">2 Beds</SelectItem>
                  <SelectItem value="3">3 Beds</SelectItem>
                  <SelectItem value="4">4 Beds</SelectItem>
                  <SelectItem value="5+">5+ Beds</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <Button className="bg-[#8A6A44] hover:bg-[#A98357] text-white py-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-['Inter'] flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
