import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { siteContent } from '../../data/siteContent';

export default function WhatsAppButton() {
  const message = encodeURIComponent(`Hello Ironex Steel and Infra, I would like to enquire about your services.`);
  const whatsappUrl = `https://wa.me/${siteContent.company.contact.whatsapp}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:bg-[#20ba5a] transition-colors duration-300"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Contact us on WhatsApp"
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-30"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      />
      <MessageSquare className="w-7 h-7 relative z-10 fill-current" />
    </motion.a>
  );
}
