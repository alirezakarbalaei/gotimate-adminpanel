"use client";

import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

const CreateProjectForm = () => {
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      projectName: "",
      description: "",
    },
    //form validation
    validationSchema: Yup.object({
      projectName: Yup.string().required("Project name is required."),
      description: Yup.string().required("Please type somthing!"),
    }),
    // submit form
    onSubmit: (values, { resetForm }) => {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Project created successfully!",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      resetForm();
      router.push("/projects/my_projects");
    },
  });
  return (
    <>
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
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blueloan dark:text-gray-400 dark:hover:text-white"
            >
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
            </Link>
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

      <section className=" w-full flex justify-center h-screen ">
        <div className="flex flex-col items-center justify-center w-full">
          <form
            onSubmit={formik.handleSubmit}
            className="flex flex-col justify-center  items-center gap-4 md:w-[60%]"
          >
            <div className="flex flex-col items-center">
              <h1 className="text-[52px]">Create Project</h1>
              <p className="text-sm py-3 leading-8 ">
                Select a name and describe your project .
              </p>
            </div>
            <div className="relative w-[100%]">
              <label className="text-dimgot" htmlFor="projectName">
                Project name
              </label>
              <input
                id="projectName"
                type="text"
                name="projectName"
                className={`text-[14px] placeholder-gray-500
              pl-4
              pr-4
              rounded-[6px]
               border border-[#e0e0e0]
              w-full
              h-[40px]
              py-2
              mt-2
              focus:outline-none focus:border-blue-400
              ${
                formik.touched.projectName &&
                formik.errors.projectName &&
                "border-red-500"
              }
            `}
                placeholder="Enter project name"
                value={formik.values.projectName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {/* text error place */}
              {formik.touched.projectName && formik.errors.projectName && (
                <span className="absolute z-[10] transition-all bg-white p-1 rounded-md border border-red-500 left-0 top-[40px] text-sm text-red-500">
                  {formik.errors.projectName}
                </span>
              )}
            </div>
            <div className="relative w-[100%]">
              <label className="text-dimgot" htmlFor="description">
                Description
              </label>
              <input
                id="description"
                type="text"
                name="description"
                className={`text-[14px] placeholder-gray-500
              pl-4
              pr-4
              rounded-[6px]
               border border-[#e0e0e0]
              w-full
              h-[40px]
              py-2
              mt-2
              focus:outline-none focus:border-blue-400
              ${
                formik.touched.description &&
                formik.errors.description &&
                "border-red-500"
              }
            `}
                placeholder="Description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {/* text error place */}
              {formik.touched.description && formik.errors.description && (
                <span className="absolute z-[10] transition-all bg-white p-1 rounded-md border border-red-500 left-0 top-[40px] text-sm text-red-500">
                  {formik.errors.description}
                </span>
              )}
            </div>
            <div className="flex w-[100%]">
              <button
                type="submit"
                className="w-[200px] flex justify-center items-center gap-1 bg-gotimate transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto"
              >
                Create Project
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default CreateProjectForm;
