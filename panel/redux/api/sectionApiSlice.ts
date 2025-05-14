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
  }),
});

export const { useLazyGetSectionByIdQuery } = sectionApiSlice;
