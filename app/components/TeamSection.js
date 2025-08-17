"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const imageUrl =
    "https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D";

  const teamMembers = [
    { name: "Lucifer Jhones", role: "Photographer", delay: 0.1 },
    { name: "Jesse Joslin", role: "Videographer", delay: 0.3 },
    { name: "Richard Archer", role: "Retoucher", delay: 0.1 },
    { name: "April Ryan", role: "Editor", delay: 0.3 },
  ];

  return (
    <div className="container-xxl px-0 py-5" id="team" ref={ref}>
      <motion.div
        className="text-center mx-auto mb-5"
        style={{ maxWidth: "500px" }}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <p className="font-semibold text-uppercase mb-2 text-main1">Our Team</p>
        <h1 className="display-6 mb-0">
          Creative Photographer And Videographer
        </h1>
      </motion.div>
      <div className="row g-0">
        {teamMembers.map((member, index) => {
          const isLeftSide = index < 2;
          const isReversed = index === 1 || index === 3;

          return (
            <motion.div
              key={index}
              className="col-lg-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: member.delay }}
            >
              <div
                className={`row g-0 ${
                  isReversed ? "flex-sm-row-reverse" : "flex-sm-row"
                } ${
                  index >= 2
                    ? index === 2
                      ? "flex-lg-row-reverse"
                      : "flex-sm-row-reverse"
                    : ""
                }`}
              >
                <div className="col-sm-6">
                  <div className="team-img position-relative">
                    <img
                      className="img-fluid"
                      src={imageUrl}
                      alt={member.name}
                    />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="h-100 p-5 d-flex flex-column justify-content-between">
                    <div className="mb-3">
                      <h4>{member.name}</h4>
                      <span>{member.role}</span>
                    </div>
                    <p>
                      Aliqu diam amet diam et eos. Clita erat ipsum et lorem et
                      sit, sed stet lorem sit clita duo
                    </p>
                    <div className="d-flex">
                      <a
                        className="btn btn-square btn-outline-primary rounded-circle me-2"
                        href="#"
                      >
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a
                        className="btn btn-square btn-outline-primary rounded-circle me-2"
                        href="#"
                      >
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a
                        className="btn btn-square btn-outline-primary rounded-circle me-2"
                        href="#"
                      >
                        <i className="fab fa-instagram"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
