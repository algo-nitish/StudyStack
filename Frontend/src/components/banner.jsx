import React from 'react'
import banner from "../../public/banner.jpg";
 

function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row">
        <div className="order-2 md:order-1 text-black md:w-1/2 w-full mt-12 md:mt-32">
          <div className="space-y-12">
            <h1 className="text-4xl font-bold">
              Hello, welcome here to learn something{" "}
              <span className="text-pink-500">new Everyday!</span>{" "}
            </h1>
            <p className="text-xl">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Numquam
              earum quo dolorem Repellendus necessitatibus ratione rerum
              provident.
            </p>
            <label className="input flex items-center gap-2 bg-white border rounded-md px-2">
              <svg
                className="h-[1em] opacity-50 text-black"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input
                type="email"
                placeholder="mail@site.com"
                required
                className="bg-white text-black placeholder-gray-500 focus:outline-none"
              />
            </label>
          </div>
          <button className="btn btn-secondary mt-6">Secondary</button>
        </div>
        <div className="order-1 text-black md:w-1/2 w-full">
        <img src={banner} className='md:w-132 md:h-130
        w-92 h-92' alt="" />
        </div>
      </div>
    </>
  );
}

export default Banner