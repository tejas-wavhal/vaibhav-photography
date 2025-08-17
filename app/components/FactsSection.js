"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";

export default function FactsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="container-xxl py-5" ref={ref}>
      <div className="container">
        <motion.div
          className="text-center mx-auto mb-5"
          style={{ maxWidth: "500px" }}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="font-semibold text-uppercase mb-2 text-main1">
            Why Choose Us!
          </p>
          <h1 className="display-6 mb-5">
            Trusted Wedding & Lifestyle Photographer
          </h1>
        </motion.div>
        <div className="row g-3">
          <motion.div
            className="col-lg-4 col-md-6 pt-lg-5"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="fact-item bg-light text-center h-100 p-5">
              <h1 className="display-2 text-main1 mb-3">
                {isInView && <CountUp end={5} duration={2} />}
              </h1>
              <h4 className="mb-3">Award Winning</h4>
              <span>
                Recognized for excellence in wedding, maternity, and portrait
                photography with multiple industry awards.
              </span>
            </div>
          </motion.div>
          <motion.div
            className="col-lg-4 col-md-6"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="fact-item bg-light text-center h-100 p-5">
              <h1 className="display-2 text-main1 mb-3">
                {isInView && <CountUp end={9} duration={2} />}
              </h1>
              <h4 className="mb-3">Years Experience</h4>
              <span>
                Over a decade of capturing weddings, family milestones, and
                events with precision and artistry.
              </span>
            </div>
          </motion.div>
          <motion.div
            className="col-lg-4 col-md-6 pt-lg-5"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="fact-item bg-light text-center h-100 p-5">
              <h1 className="display-2 text-main1 mb-3">
                {isInView && <CountUp end={122} duration={2} separator="," />}
              </h1>
              <h4 className="mb-3">Happy Clients</h4>
              <span>
                Hundreds of satisfied couples and families across India
                cherishing their timeless memories.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
