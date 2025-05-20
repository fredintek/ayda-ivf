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

    // get page by slug
    getPageBySlug: builder.query({
      query: (slug: string) => ({
        url: `page/slug/${slug}`,
      }),
    }),
  }),
});

export const { useGetBasePagesQuery, useGetPageBySlugQuery } = pageApiSlice;
