'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.footer 
      className="bg-dark text-white py-5"
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: 0.1 }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <h4 className="mb-3 uppercase" style={{ color: '#A569BD' }}>Vaibhav Photography</h4>
            <p className="mb-3 text-white-50">
              Capturing life's precious moments with passion and creativity.
            </p>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#" className="text-white-50" style={{ fontSize: '1.2rem' }}>
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-white-50" style={{ fontSize: '1.2rem' }}>
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-white-50" style={{ fontSize: '1.2rem' }}>
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 text-center text-md-end mt-4 mt-md-0">
            <p className="mb-2 text-white-50">
              <i className="fas fa-envelope me-2"></i>
              vaibhav@photography.com
            </p>
            <p className="mb-2 text-white-50">
              <i className="fas fa-phone me-2"></i>
              +91 98765 43210
            </p>
            <p className="mb-0 text-white-50">
              <i className="fas fa-map-marker-alt me-2"></i>
              Pune, Maharashtra
            </p>
          </div>
        </div>
        <hr className="my-4 border-secondary" />
        <div className="row">
          <div className="col-12 text-center">
            <p className="mb-0 text-white-50">
              &copy; 2025 Vaibhav Photography. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}