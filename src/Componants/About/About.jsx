import React, { useEffect } from 'react'

const About = () => {
    useEffect(() => {
    document.title = "About";
  }, []);
  return (
    <>
      <div className="Header d-flex justify-content-center align-items-center">
        <div className="innerHeader text-center">
          <div className="headerLogo pt-4">
            <h1 className="fw-bold mb-2 text-white">ABOUT COMPONENT</h1>
            <div className="logo mb-3 position-relative">
              <i className="fa-solid fa-star text-white"></i>
            </div>
            <div className="row w-75 mx-auto">
            <div className="col-sm-12 col-md-6 P1">
              <p className="text-white">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
            <div className="col-sm-12 col-md-6 P1">
              <p className="text-white">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default About