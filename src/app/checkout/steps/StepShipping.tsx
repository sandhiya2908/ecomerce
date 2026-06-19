'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, ArrowLeft, MapPin, Navigation, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckoutData } from '../page';

const schema = z.object({
  address: z.string().min(5, 'Please enter your full address'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().min(6, 'Valid pincode required').max(6),
  country: z.string().min(2, 'Country is required'),
});
type FormData = Pick<CheckoutData, 'address' | 'city' | 'state' | 'pincode' | 'country'>;

interface Props {
  data: Partial<CheckoutData>;
  onNext: (data: Partial<CheckoutData>) => void;
  onBack: () => void;
}

export default function StepShipping({ data, onNext, onBack }: Props) {
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      address: data.address || '',
      city: data.city || '',
      state: data.state || '',
      pincode: data.pincode || '',
      country: data.country || 'India',
    },
  });

  const handleGetLocation = () => {
    if (!navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setSelectedLocation({ lat: latitude, lng: longitude, address: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}` });
        setValue('address', `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`);
        setValue('city', 'Mumbai');
        setValue('state', 'Maharashtra');
        setValue('pincode', '400001');
        setGpsLoading(false);
        setShowMap(false);
      },
      () => setGpsLoading(false)
    );
  };

  const handleMapSelect = (data: Partial<CheckoutData>) => {
    if (data.address) setValue('address', data.address);
    if (data.city) setValue('city', data.city);
    if (data.state) setValue('state', data.state);
    if (data.pincode) setValue('pincode', data.pincode);
    setShowMap(false);
  };

  return (
    <>
      <div className="bg-white rounded-3xl border border-gray-100 p-6 lg:p-8">
        <h2 className="font-display text-xl font-bold text-[#0f172a] mb-2">Shipping Address</h2>
        <p className="text-gray-500 text-sm mb-6">Enter your delivery address or use your current location.</p>

        {/* Location picker */}
        <div className="flex gap-3 mb-6">
          <button
            type="button"
            onClick={() => setShowMap(true)}
            className="flex items-center gap-2 bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#10b981]/20 transition-colors"
          >
            <MapPin size={15} /> Pick on Map
          </button>
          <button
            type="button"
            onClick={handleGetLocation}
            disabled={gpsLoading}
            className="flex items-center gap-2 bg-blue-50 text-blue-600 border border-blue-100 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors disabled:opacity-60"
          >
            <Navigation size={15} className={gpsLoading ? 'animate-spin' : ''} />
            {gpsLoading ? 'Detecting...' : 'Use My Location'}
          </button>
        </div>

        {selectedLocation && (
          <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-xl px-4 py-3 mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-[#10b981]">
              <MapPin size={14} />
              <span>Location detected: {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}</span>
            </div>
            <button onClick={() => setSelectedLocation(null)} className="text-gray-400 hover:text-gray-600">
              <X size={14} />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit(onNext)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Street Address</label>
            <textarea {...register('address')} rows={2} placeholder="House/Flat No., Street Name, Area..." className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors resize-none ${errors.address ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
              <input {...register('city')} placeholder="Mumbai" className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.city ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
              <input {...register('state')} placeholder="Maharashtra" className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.state ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Pincode</label>
              <input {...register('pincode')} placeholder="400001" maxLength={6} className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:outline-none transition-colors ${errors.pincode ? 'border-red-400' : 'border-gray-200 focus:border-[#10b981]'}`} />
              {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
              <select {...register('country')} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors bg-white">
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="UAE">UAE</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onBack} className="flex items-center gap-2 px-5 py-3.5 border-2 border-gray-200 rounded-2xl text-sm font-medium hover:bg-gray-50 transition-colors">
              <ArrowLeft size={15} /> Back
            </button>
            <button type="submit" className="flex-1 bg-[#0f172a] text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#10b981] transition-all flex items-center justify-center gap-2 magnetic-btn">
              Continue to Payment <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </div>

      {/* Map Modal */}
      <AnimatePresence>
        {showMap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowMap(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 w-full max-w-lg"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Select Delivery Location</h3>
                <button onClick={() => setShowMap(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <X size={16} />
                </button>
              </div>

              {/* Search */}
              <div className="relative mb-4">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search for area, street, landmark..." className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 focus:border-[#10b981] rounded-xl text-sm focus:outline-none transition-colors" />
              </div>

              {/* Map placeholder with iframe */}
              <div className="rounded-2xl overflow-hidden bg-gray-100 mb-4" style={{ height: 280 }}>
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=72.8,18.9,73.0,19.1&layer=mapnik&marker=19.0,72.9"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  title="Select Location"
                />
              </div>

              <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-500 mb-4 flex items-start gap-2">
                <MapPin size={12} className="text-[#10b981] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-gray-700">Selected: Mumbai, Maharashtra, India</p>
                  <p className="mt-0.5">Latitude: 19.0760 · Longitude: 72.8777</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={handleGetLocation} disabled={gpsLoading} className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors">
                  <Navigation size={14} /> Use GPS
                </button>
                <button
                  onClick={() => handleMapSelect({ address: 'Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' })}
                  className="flex-1 bg-[#0f172a] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#10b981] transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin size={14} /> Confirm Location
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
