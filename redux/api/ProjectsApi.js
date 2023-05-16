import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";
import Cookies from "js-cookie";

export const ProjectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.baseUrl,
    prepareHeaders: (headers) => {
      const token = Cookies.get("access_token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (build) => ({
    getFilteredProjects: build.query({
      query: () => ({
        method: "POST",
        url: "/projects/dashboard/projects",
        body: {},
      }),
    }),
    getMyProjects: build.query({
      query: () => ({
        method:'POST',
        url:"/projects/my_projects",
        body:{}
      })
    }),
    getMyPlans: build.query({
      query: () => ({
        method:'POST',
        url:"/projects/plans",
        body:{ language: 'en' }
      })
    })
  }),
});
export const { 
  useGetFilteredProjectsQuery, 
  useGetMyProjectsQuery,
useGetPlansQuery
} = ProjectsApi
