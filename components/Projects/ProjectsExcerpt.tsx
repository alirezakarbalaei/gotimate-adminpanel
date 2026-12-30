"use client";

import { ProjectCard } from ".";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useGetFilteredProjectsQuery } from "@/redux/api/ProjectsApi";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { Project } from "@/lib/types";

const ProjectsExcerpt = () => {
  const { data: filteredProjects, isSuccess } = useGetFilteredProjectsQuery();
  const [data, setData] = useState<Project[]>();
  const ProjectsBreakpoints = {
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
    if (isSuccess && filteredProjects?.data?.content) {
      setData(Object.values(filteredProjects.data.content));
    }
  }, [isSuccess, filteredProjects]);
  return (
    <section className="rounded-[25px] w-full p-7 text-darkgot bg-white shadow-lg ">
      {/* top div */}
      <section className="relative flex justify-between items-center">
        <h1>Open Projects</h1>
        <Link href="/projects/open_projects">
          <button
            type="button"
            className="flex gap-2 items-center  hover:bg-gray-400 px-3 text-[14px] h-[40px] stroke-darkgot hover:stroke-white hover:text-white transition-all rounded-[30px]"
          >
            All Projects
            <svg
              width="7"
              height="11"
              viewBox="0 0 7 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.625 1.125L6 5.5L1.625 9.875"
                stroke="inherit"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </Link>
      </section>
      <Swiper
        breakpoints={ProjectsBreakpoints}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
      >
        {data?.map((project, i) => (
          <SwiperSlide key={i}>
            <ProjectCard project={project} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ProjectsExcerpt;
