import { useState, useEffect } from "react";
import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper";
import PlanCard from "@/components/Projects/PlanCard";
import axios from "axios";

const create_project = () => {
  const [plans, setPlans] = useState([]);
  const formik = useFormik({
    initialValues: {
      email: "",
      first_name: "",
      last_name: "",
      message: "",
    },
    //form validation
    validationSchema: Yup.object({
      projectName: Yup.string()
        .email("Invalid email address.")
        .required("Emaill is required."),
      description: Yup.string().required("Please type somthing!"),
    }),
    // submit form
    onSubmit: (values) => {
      postData(process.env.contactUs, values);
    },
  });

  const plansBreakpoints = {
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
    1280: {
      slidesPerView: 3,
    },
  };

  useEffect(() => {
    axios
      .post(
        "http://gotimate.com/api/projects/plans",
        JSON.stringify({ language: "en" }),
        { headers: { "Content-Type": "application/json" } }
      )
      .then((res) => {
        setPlans(res.data.data.content);
      });
  }, [plans]);

  return (
    <section className="h-screen" >
      <nav
        className="flex justify-between items-center text-darkgot"
        aria-label="Breadcrumb"
      >
        <div className="flex flex-col gap-5">
          {/* top container */}
          <div className="flex gap-4 items-center">
            <h1 className="font-semibold text-2xl ">Add New Project</h1>
            <div
              style={{
                background: "rgba(5, 105, 126, 0.1)",
              }}
              className="bg-[#0A5F6B] text-gotimate rounded-[25px] p-3"
            >
              Small Business
            </div>
          </div>
          {/* bottom container */}
        </div>
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blueloan dark:text-gray-400 dark:hover:text-white">
              <svg
                width="15"
                height="17"
                viewBox="0 0 15 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M7.20833 6.08301C6.40417 6.08301 5.75 6.73717 5.75 7.54217C5.75 8.34634 6.40417 8.99968 7.20833 8.99968C8.0125 8.99968 8.66667 8.34634 8.66667 7.54217C8.66667 6.73717 8.0125 6.08301 7.20833 6.08301ZM7.20833 10.2497C5.715 10.2497 4.5 9.03551 4.5 7.54217C4.5 6.04801 5.715 4.83301 7.20833 4.83301C8.70167 4.83301 9.91667 6.04801 9.91667 7.54217C9.91667 9.03551 8.70167 10.2497 7.20833 10.2497Z"
                  fill="#BDBDBD"
                />
                <mask
                  id="mask0_93_4199"
                  style={{ maskType: "luminance" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="15"
                  height="17"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.333008 0.666504H14.0826V16.9165H0.333008V0.666504Z"
                    fill="white"
                  />
                </mask>
                <g mask="url(#mask0_93_4199)">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.20801 1.9165C4.10634 1.9165 1.58301 4.464 1.58301 7.594C1.58301 11.5765 6.26967 15.4565 7.20801 15.6632C8.14634 15.4557 12.833 11.5757 12.833 7.594C12.833 4.464 10.3097 1.9165 7.20801 1.9165ZM7.20801 16.9165C5.71301 16.9165 0.333008 12.2898 0.333008 7.594C0.333008 3.774 3.41717 0.666504 7.20801 0.666504C10.9988 0.666504 14.083 3.774 14.083 7.594C14.083 12.2898 8.70301 16.9165 7.20801 16.9165Z"
                    fill="#BDBDBD"
                  />
                </g>
              </svg>
              projects
            </div>
          </li>
          <li>
            <div className="flex items-center">
              <svg
                aria-hidden="true"
                className="w-6 h-6 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <p className="ml-1 text-sm font-medium text-gray-700 hover:text-blueloan md:ml-2 dark:text-gray-400 dark:hover:text-white">
                create_project
              </p>
            </div>
          </li>
        </ol>
      </nav>

      <section className=" w-full flex justify-center">
        <div className="flex flex-col items-center justify-center w-full">
          <div className="flex flex-col items-center">
            <h1 className="text-[52px]">Choose your business type</h1>
            <p className="text-sm py-3 leading-8 ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod .
            </p>
          </div>

        </div>
      </section>
          {/* place for plan cards */}
          <section >
            <Swiper
              breakpoints={plansBreakpoints}
              spaceBetween={30}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination]}
              className="plansCardSwiper"
            >
              {Object.values(plans).map((plan, i) => (
                <SwiperSlide key={i}>
                  <PlanCard plan={plan} />
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
    </section>
  );
};

export default create_project;
