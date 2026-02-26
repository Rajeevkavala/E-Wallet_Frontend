import { BackgroundBeams } from "@/components/aceternity/background-beams";
import { SparklesCore } from "@/components/aceternity/sparkles";
import { RegisterForm } from "@/components/auth/register-form";
import { motion } from "framer-motion";
import { Shield, Wallet, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 px-4 py-6 md:py-8">
      {/* Background Effects */}
      <BackgroundBeams className="opacity-30" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <SparklesCore
          id="register-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={25}
          particleColor="#10b981"
          className="h-full w-full"
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="rounded-2xl border border-border/50 bg-card/90 backdrop-blur-xl p-7 shadow-2xl">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center justify-center gap-2.5 mb-7"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", duration: 0.8 }}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-md shadow-green-500/20"
            >
              <Wallet className="h-6 w-6 text-white" />
            </motion.div>
            <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 tracking-tight">
              E-Wallet
            </span>
          </Link>

          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Create an Account
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              Join E-Wallet to start sending money instantly
            </p>
          </div>

          {/* Form */}
          <RegisterForm />
        </div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-4 mt-6"
        >
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Shield className="h-3.5 w-3.5 text-green-500" />
            <span>Secure</span>
          </div>
          <div className="h-3 w-px bg-border" />
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-green-500" />
            <span>Instant Setup</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
