"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const imageUrl =
    "https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D";

  const services = [
    { title: "Weddings", delay: 0.1 },
    { title: "Portraits", delay: 0.3, ptLg5: true },
    { title: "Fashion", delay: 0.5 },
    { title: "Editorial", delay: 0.7, ptLg5: true },
  ];

  return (
    <div className="container-xxl bg-light py-5 my-5" id="services" ref={ref}>
      <div className="container py-5">
        <motion.div
          className="text-center mx-auto mb-5"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div style={{ maxWidth: "500px", margin: "auto" }}>
            <p className="font-semibold text-uppercase mb-2 text-main1">
              Our Services
            </p>
            <h1 className="display-6">
              We Provide Best Professional Services
            </h1>
          </div>
          <p style={{ maxWidth: "800px", margin: "auto" }}>
            From grand wedding celebrations to intimate portraits and
            high-fashion editorials, we offer a full range of photography
            services tailored to your unique vision. Whether it's a styled
            shoot, a special milestone, or a creative concept, we bring
            artistry, passion, and precision to every frame.
          </p>
        </motion.div>
        <div className="row g-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={`col-lg-3 col-md-6 ${service.ptLg5 ? "pt-lg-5" : ""}`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: service.delay }}
            >
              <div className="service-item d-flex flex-column bg-white p-3 pb-0">
                <div className="position-relative">
                  <img
                    className="img-fluid"
                    src={imageUrl}
                    alt={service.title}
                  />
                  {/* <div className="service-overlay">
                    <a className="btn btn-lg-square btn-outline-light rounded-circle" href="#">
                      <i className="fa fa-link text-primary"></i>
                    </a>
                  </div> */}
                </div>
                <div className="text-center p-4">
                  <h4>{service.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
