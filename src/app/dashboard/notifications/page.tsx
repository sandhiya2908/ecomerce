'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Package, Tag, Info, Check, Trash2 } from 'lucide-react';

const NOTIFICATIONS = [
  { id: '1', type: 'order', title: 'Order Shipped!', message: 'Your order ORD-29123 (Apple AirPods Pro) has been shipped. Expected delivery: Feb 6.', time: '2 hours ago', read: false, icon: Package },
  { id: '2', type: 'promo', title: 'Flash Sale Starts Now', message: 'Get up to 40% off on selected electronics. Limited time — ends at midnight!', time: '5 hours ago', read: false, icon: Tag },
  { id: '3', type: 'system', title: 'Profile Updated', message: 'Your profile information has been successfully updated.', time: '1 day ago', read: true, icon: Info },
  { id: '4', type: 'order', title: 'Order Delivered', message: 'Your order ORD-29481 (Sony WH-1000XM5) has been delivered. Rate your experience!', time: '3 days ago', read: true, icon: Package },
  { id: '5', type: 'promo', title: 'New Arrivals: Luxury Watches', message: 'We just added 12 new Swiss timepieces to our watch collection. Explore now.', time: '5 days ago', read: true, icon: Tag },
];

const typeColors: Record<string, string> = {
  order: 'bg-blue-100 text-blue-600',
  promo: 'bg-[#10b981]/10 text-[#10b981]',
  system: 'bg-gray-100 text-gray-600',
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const deleteNotification = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0f172a]">Notifications</h1>
          {unreadCount > 0 && <p className="text-sm text-gray-500 mt-0.5">{unreadCount} unread</p>}
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-2 text-sm text-[#10b981] hover:underline">
            <Check size={14} /> Mark all as read
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map(notif => (
          <motion.div
            key={notif.id}
            layout
            className={`bg-white rounded-2xl border p-5 flex gap-4 transition-all ${notif.read ? 'border-gray-100' : 'border-[#10b981]/20 bg-[#10b981]/5'}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${typeColors[notif.type]}`}>
              <notif.icon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm font-semibold ${notif.read ? 'text-gray-700' : 'text-gray-900'}`}>{notif.title}</p>
                {!notif.read && <span className="w-2 h-2 bg-[#10b981] rounded-full shrink-0 mt-1.5" />}
              </div>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{notif.message}</p>
              <p className="text-[10px] text-gray-400 mt-2">{notif.time}</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              {!notif.read && (
                <button onClick={() => markRead(notif.id)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600">
                  <Check size={13} />
                </button>
              )}
              <button onClick={() => deleteNotification(notif.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors text-gray-400 hover:text-red-500">
                <Trash2 size={13} />
              </button>
            </div>
          </motion.div>
        ))}

        {notifications.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
            <Bell size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No notifications</p>
            <p className="text-gray-400 text-sm mt-1">You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
}
