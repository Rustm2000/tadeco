"use client";


import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const NoProductAvailable = ({
  selectedTab,
  className,
}: {
  selectedTab?: string;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-10 min-h-80 space-y-4",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center space-y-2"
      >
        <Loader2 className="w-6 h-6 animate-spin text-gray-600" />
        <span className="text-gray-700 font-medium">
          De retour en stock bientôt
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="text-2xl text-gray-800 text-center"
      >
        Ressayer ultirerement ou choisir un autre Produit
      </motion.p>
    </div>
  );
};

export default NoProductAvailable;
