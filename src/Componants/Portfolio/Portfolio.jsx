import React, { useEffect, useState } from 'react'
import port1 from '../../assets/poert1.png'
import port2 from '../../assets/port2.png'
import port3 from '../../assets/port3.png'

const Portfolio = () => {
  useEffect(() => {
    document.title = "Portfolio";
  }, []);
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [port1, port2, port3, port1, port2, port3];

  function openModal(image) {
    setSelectedImage(image);
  }

  function closeModal() {
    setSelectedImage(null);
  }

  return (
    <>
    <div className="portfolio d-flex justify-content-center">
            <div className="innerHeader text-center">
               <div className="headerLogo pt-4">
                <h1 className="fw-bold mb-2">PORTFOLIO COMPONENT</h1>
                <div className="logo mb-3 position-relative">
                  <i className="fa-solid fa-star myBlueText"></i>
                </div>
               </div>

               <div className="row w-75 mx-auto g-5">
                {images.map((img, index) => (
                  <div className="col-sm-12 col-md-6 col-lg-4" key={index}>
                    <div className="portfolio-item position-relative" onClick={() => openModal(img)}>
                      <img src={img} className="img-fluid rounded-3" alt={`port${index + 1}`} />
                      <div className="portfolio-overlay">
                        <i className="fa-solid fa-plus"></i>
                      </div>
                    </div>
                  </div>
                ))}
               </div>
            </div>
        </div>
       {selectedImage && (
          <div className="portfolio-modal" onClick={closeModal}>
            <div className="modal-content">
              <img src={selectedImage} alt="Selected" className="img-fluid" />
            </div>
          </div>
        )}
    </>
  )
}

export default Portfolio