import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  delay,
  mockFilteredProjectsResponse,
  mockMyProjectsResponse,
  mockPlansResponse,
} from "@/lib/mockData";

export const ProjectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (build) => ({
    getFilteredProjects: build.query({
      queryFn: async () => {
        await delay();
        return { data: mockFilteredProjectsResponse };
      },
    }),
    getMyProjects: build.query({
      queryFn: async () => {
        await delay();
        return { data: mockMyProjectsResponse };
      },
    }),
    getMyPlans: build.query({
      queryFn: async () => {
        await delay();
        return { data: mockPlansResponse };
      },
    }),
  }),
});

export const {
  useGetFilteredProjectsQuery,
  useGetMyProjectsQuery,
  useGetMyPlansQuery,
} = ProjectsApi;
