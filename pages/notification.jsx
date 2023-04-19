import {useState} from 'react';
import OtpInput from 'react-otp-input';
import { MdDone } from 'react-icons/md'
import Swal from "sweetalert2";

const notification = ({status,title,content}) => {

  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <section className="flex  justify-center items-start flex-col gap-3 bg-white rounded-[10px] p-6 max-w-[400px]">
<h1 className="text-2xl text-left text-darkgot" >Congratulations,</h1>
  <h1 className="text-1xl text-darkgot text-left" >You are logged in successfully.</h1>
  <p className="text-sm text-dimgot" >We are developing the user dashboard and it will be available soon. Please be patient until it is completed.</p>
  {/* <div className="flex w-[100%] mt-1 ">
            <button
            type="submit"
            className="w-full flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white  h-[40px] rounded-md mx-auto"
            >Go home</button>
          </div> */}
 
        </section>
        </section>
  )
}

export default notification