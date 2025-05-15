import apiSlice from ".";

export const sectionApiSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // get section by ID
    getSectionById: builder.query({
      query: (sectionId: number) => ({
        url: `section/${sectionId}`,
      }),
    }),

    // Update Section
    updateSection: builder.mutation({
      query: ({ sectionId, body }: { sectionId: number; body: any }) => ({
        url: `section/${sectionId}`,
        method: "PATCH",
        body,
      }),
    }),

    // Delete Section
    delete: builder.mutation({
      query: (sectionId: number) => ({
        url: `section/${sectionId}`,
        method: "DELETE",
      }),
    }),

    // Delete File From Section
    deleteFileFromSection: builder.mutation({
      query: ({
        sectionId,
        files,
      }: {
        sectionId: number;
        files: string | string[];
      }) => ({
        url: `section/files/${sectionId}`,
        method: "PATCH",
        body: { files },
      }),
    }),

    // Create Section
    createSection: builder.mutation({
      query: ({ pageId, body }: { pageId: number; body: any }) => ({
        url: `section/page/${pageId}`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLazyGetSectionByIdQuery,
  useUpdateSectionMutation,
  useCreateSectionMutation,
  useDeleteMutation,
  useDeleteFileFromSectionMutation,
} = sectionApiSlice;
