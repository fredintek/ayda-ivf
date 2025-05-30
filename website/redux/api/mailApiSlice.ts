import apiSlice from ".";

export const mailApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendContactUs: builder.mutation({
      query: (data) => ({
        url: "mail",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useSendContactUsMutation } = mailApiSlice;
