import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChatAlt2, HiOutlineX, HiOutlinePaperAirplane } from 'react-icons/hi';

const SupportFAB = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">Support Chat</h3>
                <p className="text-blue-100 text-xs">We typically reply in minutes</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-blue-700 p-2 rounded-full transition">
                <HiOutlineX className="text-xl" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 h-64 bg-gray-50 overflow-y-auto flex flex-col gap-4">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-gray-600 max-w-[80%]">
                Hi there! 👋 How can we help you find your next role today?
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="flex-1 bg-gray-100 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <button className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition">
                <HiOutlinePaperAirplane className="rotate-90" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 text-white p-4 rounded-full shadow-xl shadow-blue-200 text-3xl flex items-center justify-center relative"
      >
        {isOpen ? <HiOutlineX /> : <HiOutlineChatAlt2 />}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-white rounded-full animate-bounce"></span>
        )}
      </motion.button>
    </div>
  );
};

export default SupportFAB;