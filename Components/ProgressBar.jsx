import React from "react";
import { motion } from "framer-motion";
import { span } from "framer-motion/client";

const ProgressBar = ({ icon, label, percentage, color = "bg-blue-500" }) => {
  return (
    <div className="w-full mb-5">
      {/* icon + label + percentage */}
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center gap-2">
            {icon && <span>{icon}</span>}
            <span className="text-sm font-medium text-gray-200">{label}</span>
      </div>
      <span className="text-sm font-medium text-gray-400">{percentage}%</span>
      </div>

      {/* Progress bar container */}
      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
        {/* Animated progress fill */}
        <motion.div
          className={`h-3 rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
