import { motion } from "framer-motion";

import { trackSectionView } from "../analytics/events";
import { navLinks } from "../constants";
import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

const StarWrapper = (Component, idName) =>
  function HOC() {
    return (
      <motion.section
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.25 }}
        onViewportEnter={() => {
          const sectionIndex = navLinks.findIndex(({ id }) => id === idName);
          if (sectionIndex !== -1) {
            trackSectionView(idName, sectionIndex + 1);
          }
        }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className='hash-span' id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;