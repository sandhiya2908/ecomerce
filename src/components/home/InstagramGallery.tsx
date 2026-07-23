'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const PHOTOS = [
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop',
];

export default function InstagramGallery() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <p className="text-[#8B5E3C] text-[11px] font-bold uppercase tracking-[0.2em] mb-2">Follow Us</p>
          <h2 className="font-display text-3xl font-bold text-[#1F1F1F]">
            @luxe.store
          </h2>
          <p className="text-[#777] text-xs mt-2">Tag #LUXEStore to be featured</p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
          {PHOTOS.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="relative overflow-hidden rounded-xl aspect-square bg-[#FAF8F5] group cursor-pointer"
            >
              <img
                src={src}
                alt={`Instagram post ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#8B5E3C]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ExternalLink size={20} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
