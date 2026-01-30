import React, { useEffect } from 'react'
import avataaars from '../../assets/avataaars.svg'

export default function StartFramework() {
    useEffect(() => {
    document.title = "Home";
  }, []);
  
  return (
    <>
    <div className="Header d-flex justify-content-center align-items-center">
        <div className="innerHeader text-center">
           <img src={avataaars} alt="avatar" />
           <div className="headerLogo pt-4">
            <h1 className="fw-bold mb-3 text-white">START FRAMEWORK</h1>
            <div className="logo mb-3 position-relative">
              <i className="fa-solid fa-star text-white"></i>
            </div>
           </div>
           <p className="text-white">Graphic Artist - Web Designer - Illustrator</p>
        </div>
    </div>
    </>
  )
}
