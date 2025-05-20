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

    // get all sub pages
    getAllSubPages: builder.query({
      query: () => ({
        url: `page/sub`,
      }),
    }),

    // Add page
    addPage: builder.mutation({
      query: (body) => ({
        url: "page",
        method: "POST",
        body,
      }),
    }),

    // Update page
    updatePage: builder.mutation({
      query: ({ pageId, body }) => ({
        url: `page/${pageId}`,
        method: "PATCH",
        body,
      }),
    }),

    // delete page
    deletePage: builder.mutation({
      query: (pageId: number) => ({
        url: `page/${pageId}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAllPagesQuery,
  useGetBasePagesQuery,
  useLazyGetPageBySlugQuery,
  useAddPageMutation,
  useDeletePageMutation,
  useUpdatePageMutation,
  useGetAllSubPagesQuery,
} = pagesApiSlice;
