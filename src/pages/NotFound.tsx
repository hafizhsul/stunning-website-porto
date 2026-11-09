import { motion } from "framer-motion";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="max-w-5xl mx-auto relative px-4">
          <div className="flex items-center justify-center min-h-[200px]">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-4">404</h1>
              <p className="text-lg text-muted-foreground">Page Not Found</p>
              <Link
                to="/"
                className="mt-6 inline-flex min-h-[44px] items-center rounded-md border px-4 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}