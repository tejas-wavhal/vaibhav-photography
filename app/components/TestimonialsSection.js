"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const imageUrl =
    "https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D";

  const testimonials = [
    { name: "Client Name", profession: "Profession", image: imageUrl },
    { name: "Client Name", profession: "Profession", image: imageUrl },
    { name: "Client Name", profession: "Profession", image: imageUrl },
    { name: "Client Name", profession: "Profession", image: imageUrl },
  ];

  return (
    <div className="container-xxl py-5" id="testimonials" ref={ref}>
      <div className="container">
        <motion.div
          className="text-center mx-auto mb-5"
          style={{ maxWidth: "500px" }}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="font-semibold text-uppercase mb-2 text-main1">
            Client&apos;s Review
          </p>
          <h1 className="display-6 mb-0">
            More Than 100+ Customers Trusted Us
          </h1>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={25}
            slidesPerView={1}
            loop={true}
            centeredSlides={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: ".testimonial-next",
              prevEl: ".testimonial-prev",
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 3,
              },
            }}
            className="testimonial-carousel"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial-item bg-white p-4">
                  <div className="d-flex align-items-center mb-4">
                    <img
                      className="flex-shrink-0 rounded-circle border p-1"
                      src={testimonial.image}
                      alt={testimonial.name}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                      }}
                    />
                    <div className="ms-4">
                      <h5 className="mb-1">{testimonial.name}</h5>
                      <span>{testimonial.profession}</span>
                    </div>
                  </div>
                  <p className="mb-0">
                    Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit
                    diam amet diam et eos. Clita erat ipsum et lorem et sit.
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="d-flex justify-content-center mt-4">
            <button
              className="testimonial-prev font-semibold btn bg-main1 rounded-circle me-3"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              className="testimonial-next font-semibold btn bg-main1 rounded-circle"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
