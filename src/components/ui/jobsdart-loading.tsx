"use client";

import { motion } from "framer-motion";

interface JobsDartLoadingProps {
  fullScreen?: boolean;
  message?: string;
}

export function JobsDartLoading({
  fullScreen = true,
  message = "Loading workspace..."
}: JobsDartLoadingProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 ${
        fullScreen ? "fixed inset-0 z-50 min-h-screen" : "min-h-[40vh] w-full py-10"
      }`}
    >
      <div className="flex flex-col items-center gap-3 px-4">
        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center select-none">
          Jobs<span className="text-blue-700 dark:text-blue-400">Dart</span>
        </span>

        <div className="w-36 h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full w-16 bg-blue-700 dark:bg-blue-500 rounded-full"
            animate={{
              x: ["-100%", "240%"],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {message && (
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
