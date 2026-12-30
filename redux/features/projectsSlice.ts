import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Plan, Project } from "@/lib/types";

interface ProjectsState {
  filteredProjects: Project[];
  allProjects: Project[];
  myProjects: Project[];
  plans: Plan[];
}

const initialState: ProjectsState = {
  filteredProjects: [],
  allProjects: [],
  myProjects: [],
  plans: [],
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    getFiltertedProjects: (state, action: PayloadAction<Project[]>) => {
      state.filteredProjects = action.payload;
    },
    getAllProjects: (state, action: PayloadAction<Project[]>) => {
      state.allProjects = action.payload;
    },
    getMyProjects: (state, action: PayloadAction<Project[]>) => {
      state.myProjects = action.payload;
    },
    getAllPlans: (state, action: PayloadAction<Plan[]>) => {
      state.plans = action.payload;
    },
  },
});

export const {
  getFiltertedProjects,
  getAllProjects,
  getMyProjects,
  getAllPlans,
} = projectsSlice.actions;

export default projectsSlice.reducer;
