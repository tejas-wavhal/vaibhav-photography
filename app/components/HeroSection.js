"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const [showModal, setShowModal] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");

  const handleVideoPlay = () => {
    setVideoSrc("https://www.youtube.com/embed/DWRcNpR6Kdc");
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setVideoSrc("");
  };

  const imageUrl =
    "https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D";

  return (
    <>
      <div className="container-fluid hero-header bg-light py-5 mb-5 h-dvh flex items-end justify -center">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <motion.h1
                className="text-uppercase mb-3 text-nowrap font-semibold text-white"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Welcome To <br /> Vaibhav Photography
              </motion.h1>
              {/* <motion.p 
                className="display-5 mb-3 text-2xl"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Wedding And Portrait Studio Based in India
              </motion.p> */}
              <motion.p
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-xl text-white font-thin"
              >
                From luxury weddings to intimate family portraits, Vaibhav
                Photography creates elegant, high-quality images for every
                milestone—weddings, maternity, newborn, and beyond.
              </motion.p>
              <motion.div
                className="d-flex align-items-center pt-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {/* <a href="#" className="btn btn-primary py-3 px-4 me-5">Explore More</a> */}
                <button
                  type="button"
                  className="btn-play"
                  onClick={handleVideoPlay}
                >
                  <span></span>
                </button>
                <h5 className="ms-4 mb-0 d-none d-sm-block text-white">
                  Play Video
                </h5>
              </motion.div>
            </div>
            <motion.div
              className="col-lg-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              {/* <div className="row g-3">
                <div className="col-6 text-end">
                  <img className="img-fluid bg-white p-3 w-100 mb-3" src={imageUrl} alt="Photography" />
                  <img className="img-fluid bg-white p-3 w-50" src={imageUrl} alt="Photography" />
                </div>
                <div className="col-6">
                  <img className="img-fluid bg-white p-3 w-50 mb-3" src={imageUrl} alt="Photography" />
                  <img className="img-fluid bg-white p-3 w-100" src={imageUrl} alt="Photography" />
                </div>
              </div> */}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showModal && (
        <div
          className="modal modal-video fade show"
          style={{ display: "block" }}
          tabIndex="-1"
          onClick={handleModalClose}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content rounded-0">
              <div className="modal-header">
                <h3 className="modal-title">Youtube Video</h3>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleModalClose}
                ></button>
              </div>
              <div className="modal-body">
                <div className="ratio ratio-16x9">
                  <iframe
                    className="embed-responsive-item"
                    src={`${videoSrc}?autoplay=1&modestbranding=1&showinfo=0`}
                    allowFullScreen
                    allow="autoplay"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {showModal && <div className="modal-backdrop fade show"></div>}
    </>
  );
}
