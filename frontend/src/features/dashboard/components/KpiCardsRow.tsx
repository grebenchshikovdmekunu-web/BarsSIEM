import { motion } from "framer-motion";
import { ShieldAlert, Server, Activity, AlertOctagon } from "lucide-react";
import { KpiCard } from "./KpiCard";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export const KpiCardsRow = () => {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6"
    >
      <motion.div variants={item}>
        <KpiCard
          title="Total Incidents Today"
          value={142}
          icon={ShieldAlert}
          color="orange"
          subtext="+12% since yesterday"
        />
      </motion.div>
      <motion.div variants={item}>
        <KpiCard
          title="Active Agents"
          value={1048}
          icon={Server}
          color="green"
          subtext="2 offline"
          isLive
        />
      </motion.div>
      <motion.div variants={item}>
        <KpiCard
          title="Events Per Second (EPS)"
          value={8432}
          icon={Activity}
          color="blue"
          subtext="Peak: 12,400"
          isLive
        />
      </motion.div>
      <motion.div variants={item}>
        <KpiCard
          title="Critical Alerts"
          value={3}
          icon={AlertOctagon}
          color="red"
          subtext="Requires immediate action"
        />
      </motion.div>
    </motion.div>
  );
};
