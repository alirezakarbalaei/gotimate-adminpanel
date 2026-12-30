import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { delay, mockLastQuestionariesResponse } from "@/lib/mockData";
import type { ApiResponse, Questionary } from "@/lib/types";

export const QuestionaryApi = createApi({
  reducerPath: "questionaryApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (build) => ({
    getLastQuestionary: build.query<ApiResponse<Questionary[]>, void>({
      queryFn: async () => {
        await delay();
        return { data: mockLastQuestionariesResponse };
      },
    }),
  }),
});

export const { useGetLastQuestionaryQuery } = QuestionaryApi;
