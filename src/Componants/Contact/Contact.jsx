import React, { useEffect } from 'react'

const Contact = () => {
  useEffect(() => {
    document.title = "Contact";
  }, []); 
  return (
    <>
      <div className="contact d-flex justify-content-center">
        <div className="innerHeader text-center">
          <div className="headerLogo pt-4">
            <h1 className="fw-bold mb-2">CONTACT COMPONENT</h1>
            <div className="logo mb-3 position-relative">
              <i className="fa-solid fa-star myBlueText"></i>
            </div>
          </div>
          <form className="p-3 mt-5 contact-form  text-start">
            <div className="form-floating mb-5">
              <input type="text" className="form-control bg-dark text-light" id="username" placeholder="userName"/>
              <label htmlFor="username">userName</label>
            </div>
            <div className="form-floating mb-5">
              <input type="number" className="form-control bg-dark text-light" id="age" placeholder="userAge"/>
              <label htmlFor="age">userAge</label>
            </div>
            <div className="form-floating mb-5">
              <input type="email" className="form-control bg-dark text-light" id="email" placeholder="userEmail"/>
              <label htmlFor="email">userEmail</label>
            </div>
            <div className="form-floating mb-5">
              <input type="password" className="form-control bg-dark text-light" id="password" placeholder="userPassword"/>
              <label htmlFor="password">userPassword</label>
            </div>
            <button type="submit" className="btn btn-primary">
              send Message
            </button>
          </form>
        </div>
      </div> 
    </>
  )
}

export default Contact