import apiSlice from ".";

export const pageApiSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // get all base pages
    getBasePages: builder.query({
      query: () => ({
        url: "page/base",
      }),
    }),
  }),
});

export const { useGetBasePagesQuery } = pageApiSlice;
