import { motion } from "framer-motion";

const Loading = () => {
  return (
    <motion.div
      id="loading"
      className="w-[100vw] h-[100vh] flex items-center justify-center bg-[#FAF7F2]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col items-center border-b-2 border-[#3D2B1F] pb-2"
      >
        <span className="font-playfair italic text-[52px] text-[#3D2B1F] leading-tight">
          Aryan
        </span>
        <span className="font-playfair italic text-[52px] text-[#3D2B1F] leading-tight">
          Gwalani
        </span>
      </motion.div>
    </motion.div>
  );
};

export default Loading;
