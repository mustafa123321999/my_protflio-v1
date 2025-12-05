import React from 'react'

const Footer = () => {

  return (

    <section className='c-space pt-7 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5'>
        
        <div className="text-white-500 flex gap-2 hover:text-gray-300 duration-75">

            <p className='hover:text-white duration-100'>Terms & Conditions</p>
            <p className='hover:text-white duration-100'>|</p>
            <p className='hover:text-white duration-100'>Privet Policy</p>

        </div>

        {/* for now used only to add gsap to them  */}
        {/* d className applied to all <div></div> elemnts */}
        {/* a className applied to all <a></a> tags */}
        {/* i className applied to all <i></i> tags */}

        <div className="flex gap-3">


            <div className="social-icon d">

              <a href="https://github.com/mustafa123321999" target="_blank" className='footer-a a' >  
                  <i className="fa-brands fa-github i"></i>
              </a>  

            </div>

            <div className="social-icon d">

              <a href="https://x.com/Amir12332199" target="_blank" className='footer-a a' >          
                  <i className="fa-brands fa-twitter i"></i>
              </a>  

            </div>

            <div className="social-icon d">

              <a href="https://www.instagram.com/ne0spark/" target="_blank" className='footer-a a'>  
                <i className="fa-brands fa-instagram i"></i>
              </a>  

            </div>

            <div className="social-icon d">

              <a href="https://www.tiktok.com/@neo_.spark" target="_blank" className='footer-a a'>  
                <i className="fa-brands fa-tiktok i"></i>
              </a>  

            </div>
            
            <div className="social-icon d">

              <a href="https://www.linkedin.com/in/mustafa-kamal-153a48320/" target="_blank" className='footer-a a'>  
                <i className="fa-brands fa-linkedin i"></i>
              </a>  

            </div>

            <div className="social-icon d">

              <a href="https://profile.indeed.com/?hl=en_US&co=US&from=gnav-homepage" target="_blank" className='footer-a a'>  
                <i className="fa-brands text-[5.5px] i">indeed</i>  
              </a>  

            </div>

            <div className="social-icon d">

              <a href="https://www.upwork.com/freelancers/~013e5d07e90a30f11c" target="_blank" className='footer-a a'>  
                <i className="fa-brands text-[5.5px] i">upwork</i>  
              </a>  

            </div>

            <div className="social-icon d">

              <a href="https://www.fiverr.com/amir12332199/buying?source=avatar_menu_profile" target="_blank" className='footer-a '>  
                  <i className="fa-brands text-[5.5px]">fiverr</i>  
              </a>  

            </div>

            <div className="social-icon d">

              <a href="https://www.freelancer.com/u/amirkamal656" target="_blank" className='footer-a flexs flex-col gap-0.5 a'>  
                <i className="fa-brands text-[5.5px] i">free</i>
                <i className="fa-brands text-[5.5px] i">lancer</i>
              </a>  

            </div>

        </div>

        <p className="text-white-500 hover:text-gray-300 duration-75">© Mustafa. All rights reserved.</p>

    </section>

  )
}

export default Footer