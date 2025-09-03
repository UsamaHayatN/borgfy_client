// components/Services.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const services = [
  { title: 'Digital Transformation', image: '/images/service1.jpg' },
  { title: 'AI Solutions', image: '/images/service2.jpg' },
  { title: 'Web & Mobile Development', image: '/images/service3.jpg' },
];

export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Image src={service.image} alt={service.title} width={400} height={300} className="mx-auto mb-4 rounded-lg" loading="lazy" />
              <h3 className="text-2xl font-semibold">{service.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}