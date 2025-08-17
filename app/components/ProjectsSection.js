"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import ImageGallery from "react-image-gallery";

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [showGallery, setShowGallery] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const imageUrl =
    "https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D";

  const projects = [
    { title: "Memory", category: "memory" },
    { title: "Wedding", category: "wedding" },
    { title: "Portrait", category: "portrait" },
    { title: "Travel", category: "travel" },
    { title: "Wedding", category: "wedding" },
    { title: "Memory", category: "memory" },
    { title: "Fashion", category: "fashion" },
    { title: "Portrait", category: "portrait" },
  ];

  const galleryImages = projects.map((project, index) => ({
    original: imageUrl,
    thumbnail: imageUrl,
    // description: project.title,
  }));

  const handleImageClick = (index) => {
    setCurrentIndex(index);
    setShowGallery(true);
  };

  const handleScreenChange = (isFullscreenActive) => {
    setIsFullscreen(isFullscreenActive);
  };

  const projectColumns = [
    [projects[0], projects[1]],
    [projects[2], projects[3]],
    [projects[4], projects[5]],
    [projects[6], projects[7]],
  ];

  return (
    <>
      <div className="container-xxl py-5" id="projects" ref={ref}>
        <div className="container">
          <motion.div
            className="text-center mx-auto mb-5"
            style={{ maxWidth: "500px" }}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="font-semibold text-uppercase mb-2 text-main1">
              Our Works
            </p>
            <h1 className="display-6 mb-0">Our Best Photography Work</h1>
          </motion.div>
          <div className="row g-3">
            {projectColumns.map((column, columnIndex) => (
              <motion.div
                key={columnIndex}
                className="col-lg-3 col-md-6"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.8, delay: 0.1 + columnIndex * 0.2 }}
              >
                <div className="row g-3">
                  {column.map((project, projectIndex) => {
                    const globalIndex = columnIndex * 2 + projectIndex;
                    return (
                      <div
                        key={projectIndex}
                        className="col-12 cursor-pointer"
                        onClick={() => handleImageClick(globalIndex)}
                      >
                        <div className="project-item">
                          <img
                            className="img-fluid"
                            src={imageUrl}
                            alt={project.title}
                          />
                          {/* <a 
                            className="project-title h5 mb-0" 
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleImageClick(globalIndex);
                            }}
                          >
                            {project.title}
                          </a> */}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Image Gallery Modal */}
      {showGallery && (
        <motion.div
          className="position-fixed w-100 h-100 d-flex align-items-center justify-content-center"
          style={{
            top: 0,
            left: 0,
            zIndex: 9999,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
          }}
          onClick={() => setShowGallery(false)}
          initial={{ opacity: 0, backgroundColor: "rgba(0, 0, 0, 0)" }}
          animate={{ opacity: 1, backgroundColor: "rgba(0, 0, 0, 0.85)" }}
          exit={{ opacity: 0, backgroundColor: "rgba(0, 0, 0, 0)" }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="modal fade show d-flex align-items-center justify-content-center"
            style={{
              display: "block",
              zIndex: 9999,
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
            onClick={() => setShowGallery(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="modal-dialog modal-xl"
              style={{
                width: "-webkit-fill-available",
              }}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Project Gallery</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowGallery(false)}
                  ></button>
                </div>
                <div className="modal-body p-0">
                  <div
                    className={
                      isFullscreen ? "gallery-fullscreen" : "gallery-modal"
                    }
                  >
                    <ImageGallery
                      items={galleryImages}
                      startIndex={currentIndex}
                      showThumbnails={true}
                      showFullscreenButton={true}
                      showPlayButton={false}
                      onScreenChange={handleScreenChange}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
      {showGallery && (
        <motion.div
          className="modal-backdrop"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            zIndex: 9998,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </>
  );
}
