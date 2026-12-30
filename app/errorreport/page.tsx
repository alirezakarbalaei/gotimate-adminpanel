"use client";

import {useState} from 'react';
import OtpInput from '@/components/OtpInput';

const ErrorReport = () => {

  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <form className="flex flex-col gap-4 sm:bg-[#fafafa] py-5 rounded-3xl p-4 max-w-[400px]">
        <h1 className='text-3xl font-bold ' >Error Report</h1>
        <p>Lorem ipsum dolor sit amet, consectetur or sit .</p>
        <div className="flex flex-col items-center justify-center gap-3" >
           
        <div className="relative w-[100%]">
            <div
              className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    left-0
                    top-0
                    h-full
                    w-10
                    text-gray-400
                  "
            >
              <svg
                width="21"
                height="20"
                viewBox="0 0 21 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.8">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M3.83325 4.16667C3.37682 4.16667 2.99992 4.54357 2.99992 5V15C2.99992 15.4564 3.37682 15.8333 3.83325 15.8333H17.1666C17.623 15.8333 17.9999 15.4564 17.9999 15V5C17.9999 4.54357 17.623 4.16667 17.1666 4.16667H3.83325ZM1.33325 5C1.33325 3.6231 2.45635 2.5 3.83325 2.5H17.1666C18.5435 2.5 19.6666 3.6231 19.6666 5V15C19.6666 16.3769 18.5435 17.5 17.1666 17.5H3.83325C2.45635 17.5 1.33325 16.3769 1.33325 15V5Z"
                    fill="#637381"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M1.48396 4.52202C1.74789 4.14498 2.2675 4.05329 2.64454 4.31722L10.5 9.81603L18.3554 4.31722C18.7325 4.05329 19.2521 4.14498 19.516 4.52202C19.7799 4.89906 19.6883 5.41867 19.3112 5.6826L10.9779 11.5159C10.6909 11.7168 10.309 11.7168 10.0221 11.5159L1.68877 5.6826C1.31173 5.41867 1.22003 4.89906 1.48396 4.52202Z"
                    fill="#637381"
                  />
                </g>
              </svg>
            </div>
            <input
              id="email"
              type="email"
              name="email"
              className="
                    text-sm
                    placeholder-gray-500
                    pl-10
                    pr-4
                    rounded-2xl
                    border border-gray-400
                    h-[54px]
                    w-full
                    py-2
                    focus:outline-none focus:border-blue-400
                  "
              placeholder="Enter your name"
            />
          </div>


          <div className="relative w-[100%]">
          <div
              className="
                    inline-flex
                    justify-center
                    absolute
                    left-0
                    top-0
                    h-full
                    w-10
                    text-gray-400
                    py-3
                  "
            >
            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<g opacity="0.8">
<path fillRule="evenodd" clipRule="evenodd" d="M2.06573 3.23223C2.53457 2.76339 3.17045 2.5 3.8335 2.5H9.66683C10.1271 2.5 10.5002 2.8731 10.5002 3.33333C10.5002 3.79357 10.1271 4.16667 9.66683 4.16667H3.8335C3.61248 4.16667 3.40052 4.25446 3.24424 4.41074C3.08796 4.56702 3.00016 4.77899 3.00016 5V16.6667C3.00016 16.8877 3.08796 17.0996 3.24424 17.2559C3.40052 17.4122 3.61248 17.5 3.8335 17.5H15.5002C15.7212 17.5 15.9331 17.4122 16.0894 17.2559C16.2457 17.0996 16.3335 16.8877 16.3335 16.6667V10.8333C16.3335 10.3731 16.7066 10 17.1668 10C17.6271 10 18.0002 10.3731 18.0002 10.8333V16.6667C18.0002 17.3297 17.7368 17.9656 17.2679 18.4344C16.7991 18.9033 16.1632 19.1667 15.5002 19.1667H3.8335C3.17045 19.1667 2.53457 18.9033 2.06573 18.4344C1.59689 17.9656 1.3335 17.3297 1.3335 16.6667V5C1.3335 4.33696 1.59689 3.70107 2.06573 3.23223Z" fill="#637381"/>
<path fillRule="evenodd" clipRule="evenodd" d="M17.1668 2.39891C16.919 2.39891 16.6813 2.49735 16.5061 2.67259L8.75265 10.426L8.31215 12.188L10.0741 11.7475L17.8276 3.99408C18.0028 3.81884 18.1013 3.58117 18.1013 3.33334C18.1013 3.08551 18.0028 2.84784 17.8276 2.67259C17.6524 2.49735 17.4147 2.39891 17.1668 2.39891ZM15.3276 1.49408C15.8154 1.00628 16.477 0.732239 17.1668 0.732239C17.8567 0.732239 18.5183 1.00628 19.0061 1.49408C19.4939 1.98188 19.7679 2.64348 19.7679 3.33334C19.7679 4.02319 19.4939 4.68479 19.0061 5.17259L11.0894 13.0893C10.9826 13.1961 10.8488 13.2718 10.7023 13.3085L7.36896 14.1418C7.08498 14.2128 6.78458 14.1296 6.57759 13.9226C6.37061 13.7156 6.2874 13.4152 6.3584 13.1312L7.19173 9.79789C7.22836 9.65137 7.30413 9.51755 7.41092 9.41075L15.3276 1.49408Z" fill="#637381"/>
</g>
</svg>

            </div>
          <textarea
    className="text-sm
    placeholder-gray-500
    pl-10
    pr-4
    py-3
    rounded-2xl
    border border-gray-400
    w-full
    focus:outline-none focus:border-blue-400"
    id="exampleFormControlTextarea1"
    rows={4}
    placeholder="Type your message"></textarea>
  
          </div>

             <p className='leading-8' >
             We will quickly respond to your problem via email.
             </p>
        </div>
         <button
              type="submit"
              className="w-[90%] flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-gray-300 text-white hover:text-gray-800 h-[54px] rounded-md mx-auto my-3 "
            >
             Submit
          
            </button>
        </form>
        </section>
  )
}

export default ErrorReport