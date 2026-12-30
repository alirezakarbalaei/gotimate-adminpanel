import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  delay,
  mockFilteredProjectsResponse,
  mockMyProjectsResponse,
  mockPlansResponse,
} from "@/lib/mockData";
import type { ApiResponse, Plan, Project } from "@/lib/types";

export const ProjectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (build) => ({
    getFilteredProjects: build.query<ApiResponse<Project[]>, void>({
      queryFn: async () => {
        await delay();
        return { data: mockFilteredProjectsResponse };
      },
    }),
    getMyProjects: build.query<ApiResponse<Project[]>, void>({
      queryFn: async () => {
        await delay();
        return { data: mockMyProjectsResponse };
      },
    }),
    getMyPlans: build.query<ApiResponse<Plan[]>, void>({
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
