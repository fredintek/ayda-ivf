import apiSlice from ".";

export const pageApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // get all base pages
    getBasePages: builder.query({
      query: () => ({
        url: "page/base",
      }),
    }),

    // get page by slug
    getPageBySlug: builder.query({
      query: (slug: string) => ({
        url: `page/slug/${slug}`,
      }),
    }),

    // get page by type
    getPageByType: builder.query({
      query: (type: string) => ({
        url: `page/type/${type}`,
      }),
    }),
  }),
});

export const {
  useGetBasePagesQuery,
  useGetPageBySlugQuery,
  useGetPageByTypeQuery,
} = pageApiSlice;
