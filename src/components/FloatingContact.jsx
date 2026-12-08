import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Lucide for UI state icons
import { IoMdHelpCircle, IoMdClose } from 'react-icons/io';
// React Icons for branding
import { 
  FaWhatsapp, 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaEnvelope 
} from 'react-icons/fa';

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  const socialLinks = [
    { 
      name: 'WhatsApp', 
      icon: <FaWhatsapp size={22} />, 
      href: 'https://wa.me/yournumber', 
      color: 'bg-[#25D366]' 
    },
    { 
      name: 'LinkedIn', 
      icon: <FaLinkedinIn size={20} />, 
      href: 'https://linkedin.com/in/yourprofile', 
      color: 'bg-[#0077B5]' 
    },
    { 
      name: 'Instagram', 
      icon: <FaInstagram size={22} />, 
      href: 'https://instagram.com/yourhandle', 
      color: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]' 
    },
    { 
      name: 'Facebook', 
      icon: <FaFacebookF size={20} />, 
      href: 'https://facebook.com/yourpage', 
      color: 'bg-[#1877F2]' 
    },
    { 
      name: 'Gmail', 
      icon: <FaEnvelope size={20} />, 
      href: 'mailto:your@email.com', 
      color: 'bg-[#EA4335]' 
    },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[999] flex flex-col items-center gap-4">
      
      {/* Expanded Menu */}
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col gap-3 mb-2">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0, y: 20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, x: -5 }}
                className={`${link.color} text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center relative group transition-shadow hover:shadow-blue-500/20`}
              >
                {link.icon}
                
                {/* Tooltip */}
                <span className="absolute right-16 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase font-black tracking-[0.2em] pointer-events-none shadow-xl">
                  {link.name}
                </span>
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 ${
          isOpen 
            ? 'bg-zinc-900 border border-white/10 rotate-90' 
            : 'bg-blue-600 hover:bg-blue-500'
        } text-white`}
      >
        {isOpen ? (
          <IoMdClose size={28} />
        ) : (
          <motion.div
            animate={{ 
              y: [0, -3, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 3,
              ease: "easeInOut" 
            }}
          >
            <IoMdHelpCircle size={32} />
          </motion.div>
        )}
      </motion.button>

      {/* Pulse Effect when closed */}
      {!isOpen && (
        <span className="absolute inset-0 rounded-2xl bg-blue-500 animate-ping opacity-20 pointer-events-none" />
      )}
    </div>
  );
};

export default FloatingContact;