import apiSlice from ".";

export const pagesApiSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // get all pages
    getAllPages: builder.query({
      query: () => ({
        url: "page/all",
      }),
    }),

    // get all pages
    getBasePages: builder.query({
      query: () => ({
        url: "page/base",
      }),
    }),

    // get all pages
    getPageBySlug: builder.query({
      query: (slug: string) => ({
        url: `page/slug/${slug}`,
      }),
    }),
  }),
});

export const {
  useGetAllPagesQuery,
  useGetBasePagesQuery,
  useLazyGetPageBySlugQuery,
} = pagesApiSlice;
