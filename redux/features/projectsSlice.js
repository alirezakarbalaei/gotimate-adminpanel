import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    filteredProjects:[],
    allProjects:[],
    myProjects:[],
    plans:[]
}

const projectsSlice = createSlice({
    name:'projects',
    initialState,
    reducers: {
        getFiltertedProjects: (state, action) => {
            state.filteredProjects = action.payload
        },
        getAllProjects: (state, action) => {
            state.allProjects = action.payload
        },
        getMyProjects: (state, action) => {
            state.myProjects = action.payload
        },
        getAllPlans: (state, action) => {
            state.plans = action.payload
        }
    }
})

export const {
    getFiltertedProjects,
    getAllProjects,
    getMyProjects,
    getAllPlans
} = projectsSlice.actions

export default projectsSlice.reducer