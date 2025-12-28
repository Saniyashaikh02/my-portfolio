// "use client";

// import { motion } from "framer-motion";

// export function Reveal({ children }: { children: React.ReactNode }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 60 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.7, ease: "easeOut" }}
//       viewport={{ once: true }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// export function Stagger({ children }: { children: React.ReactNode }) {
//   return (
//     <motion.div
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once: true }}
//       variants={{
//         hidden: {},
//         show: { transition: { staggerChildren: 0.2 } },
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// export const staggerItem = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0 },
// };
