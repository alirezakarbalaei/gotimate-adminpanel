import {useState} from 'react';
import OtpInput from 'react-otp-input';
import { MdDone } from 'react-icons/md'

const index = ({status,title,content}) => {

  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <div className=' absolute top-0 bottom-0 right-0 left-0 z-[1] w-screen h-screen hero-partial' ></div>
      
      <section className=" relative z-[2] flex justify-center items-start flex-col gap-3 bg-white rounded-[10px] p-6 max-w-[400px]">
<h1 className="text-2xl text-left text-darkgot" >404</h1>
  <h1 className="text-1xl text-darkgot text-left" >Page not found.</h1>
  <p className="text-sm text-dimgot" >We are developing the product, so it is possible that the page you want will be available after the final realization of the dashboard. please be patient.</p>
  {/* <div className="flex w-[100%] mt-1 ">
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white  h-[40px] rounded-md mx-auto"
            >Go to dashboard</button>
          </div> */}
 
        </section>
        </section>
  )
}

export default index