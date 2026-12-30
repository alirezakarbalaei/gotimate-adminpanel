import { configureStore } from "@reduxjs/toolkit";
import recoveryReducer from "./features/recoverySlice";
import walletsSlice from "./features/walletsSlice";
import authSlice from "./features/authSlice";
import projectsSlice from "./features/projectsSlice";
import { WalletsApi } from "./api/WalletsApi";
import { ProjectsApi } from "./api/ProjectsApi";
import { QuestionaryApi } from "./api/QuestionaryApi";

export const store = configureStore({
  reducer: {
    password: recoveryReducer,
    wallets: walletsSlice,
    authToken: authSlice,
    projects: projectsSlice,
    [WalletsApi.reducerPath]: WalletsApi.reducer,
    [ProjectsApi.reducerPath]: ProjectsApi.reducer,
    [QuestionaryApi.reducerPath]: QuestionaryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      WalletsApi.middleware,
      ProjectsApi.middleware,
      QuestionaryApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
