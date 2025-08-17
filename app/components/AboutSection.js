"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const imageUrl =
    "https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D";

  return (
    <div className="container-xxl py-5 overflow-hidden" id="about" ref={ref}>
      <div className="container">
        <div className="row g-5">
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="row g-3 position-relative h-100">
              <div className="col-6 relative -top-10">
                <img
                  className="img-fluid bg-light p-3"
                  src={"https://res.cloudinary.com/dqqutm1vz/image/upload/v1751210858/samples/man-portrait.jpg"}
                  alt="About Us"
                />
              </div>
              <div className="col-6 align-self-end">
                <img
                  className="img-fluid bg-light p-3"
                  src={"https://res.cloudinary.com/dqqutm1vz/image/upload/v1751210858/samples/man-portrait.jpg"}
                  alt="About Us"
                />
              </div>
            </div>
          </motion.div>
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="h-100">
              <p className="font-semibold text-uppercase mb-2 text-main1">
                About Us
              </p>
              <h1 className="display-6 mb-4">
                We Are Creative And Professional Photographer
              </h1>
              <p>
                Vaibhav Photography is a professional photography service in
                Pune, offering wedding photography, maternity shoots, baby
                photography, pre-wedding sessions, and event coverage.
              </p>
              <p>
                Our mission is simple—capture the beauty of life’s most
                important moments and preserve them for generations. Whether
                it’s the grandeur of an Indian wedding or the quiet joy of
                parenthood, our photographs are crafted to reflect your unique
                journey.
              </p>
              {/* <div className="row g-2 mb-4">
                <div className="col-sm-6">
                  <i className="fa fa-check text-primary me-3"></i>Quality
                  Products
                </div>
                <div className="col-sm-6">
                  <i className="fa fa-check text-primary me-3"></i>Custom
                  Products
                </div>
                <div className="col-sm-6">
                  <i className="fa fa-check text-primary me-3"></i>Online Order
                </div>
                <div className="col-sm-6">
                  <i className="fa fa-check text-primary me-3"></i>Home Delivery
                </div>
              </div> */}
              {/* <a className="btn btn-primary py-3 px-5" href="#">
                Read More
              </a> */}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
