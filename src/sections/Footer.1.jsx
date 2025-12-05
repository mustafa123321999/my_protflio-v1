import React from "react";

export const Footer = () => {
  return (
    <section className="c-space pt-7 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5">
      <div className="text-white-500 flex gap-2">
        <p>Terms & Conditions</p>
        <p>|</p>
        <p>Privet Policy</p>
      </div>

      <div className="flex gap-3">
        <div className="social-icon">
          <a
            href="https://github.com/mustafa123321999"
            target="_blank"
            className="footer-a">
            <i className="fa-brands fa-github"></i>
          </a>

          {/* <a href="https://github.com/mustafa123321999" target="_blank" className='text-gray-200
            flex justify-center items-center scale-145 hover:text-white duration-75' >
                <i className="fa-brands fa-github"></i>
            </a>   */}
        </div>

        <div className="social-icon">
          <a
            href="https://x.com/Amir12332199"
            target="_blank"
            className="text-gray-200
              flex justify-center items-center scale-145 hover:text-white duration-75">
            <i className="fa-brands fa-twitter"></i>
          </a>
        </div>

        <div className="social-icon">
          <a
            href="https://www.instagram.com/ne0spark/"
            target="_blank"
            className="text-gray-200
              flex justify-center items-center scale-145 hover:text-white duration-75 ">
            <i className="fa-brands fa-instagram"></i>
          </a>
        </div>
      </div>

      <p className="text-white-500">© Mustafa. All rights reserved.</p>
    </section>
  );
};
