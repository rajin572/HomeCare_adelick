import { baseApi } from "../../api/baseApi";

const companyFeedbackAPi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addFeedback: builder.mutation({
      query: (data) => ({
        url: `/feedback`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useAddFeedbackMutation } = companyFeedbackAPi;
