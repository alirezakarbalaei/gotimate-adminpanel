import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/dist/query/react';
import Cookies from 'js-cookie';

export const QuestionaryApi = createApi({
    reducerPath:'questionaryApi',
    baseQuery: fetchBaseQuery({
        baseApiUrl: process.env.baseApiUrl,
        prepareHeaders: (headers) => {
            const token = Cookies.get('access_token');
            if (token) {
              headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
          },
    }),
    endpoints: (build) => ({
        getLastQuestionary: build.query({
            query: () => ({
                method:'POST',
                url: '/projects/dashboard/questionniares',
                body: {},
              }),
        })
    })
})

export const { useGetLastQuestionaryQuery } = QuestionaryApi;