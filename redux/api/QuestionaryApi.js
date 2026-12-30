import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { delay, mockLastQuestionariesResponse } from "@/lib/mockData";

export const QuestionaryApi = createApi({
  reducerPath: "questionaryApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (build) => ({
    getLastQuestionary: build.query({
      queryFn: async () => {
        await delay();
        return { data: mockLastQuestionariesResponse };
      },
    }),
  }),
});

export const { useGetLastQuestionaryQuery } = QuestionaryApi;
