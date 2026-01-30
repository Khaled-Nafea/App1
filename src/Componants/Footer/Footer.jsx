

const Footer = () => {
  return (
    <>
      <footer className="text-white text-center bottom-0 start-0 end-0">    
          <div className="row">
            <div className="col-sm-12 col-md-4">
              <div className="card-body p-3">
                  <h3>LOCATION</h3>
                  <p>2215 John Daniel Drive</p>
                  <p>Clark, MO 65243</p>
              </div>
            </div>
             <div className="col-sm-12 col-md-4">
              <div className="card-body p-3">
                  <h3>AROUND THE WEB</h3>
                  <div className="icons d-flex justify-content-center gap-2">
                    <i className="fab fa-facebook-f"></i>
                    <i className="fab fa-twitter"></i>
                    <i className="fab fa-linkedin-in"></i>
                    <i className="fa-solid fa-globe"></i>
                  </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-4">
              <div className="card-body p-3">
                  <h3>ABOUT FREELANCER</h3>
                  <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
              </div>
            </div>
          </div>
        
      </footer>
      <div className="text-center copyright ">
        <p>Copyright © Your Website 2021</p>
      </div>
    </>
  )
}

export default Footer