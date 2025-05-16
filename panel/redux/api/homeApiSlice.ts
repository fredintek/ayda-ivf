import apiSlice from ".";

export const homeApiSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // update hero
    updateHero: builder.mutation({
      query: (body) => ({
        url: "home/hero",
        method: "PATCH",
        body,
      }),
    }),

    // update welcome
    updateWelcome: builder.mutation({
      query: (body) => ({
        url: "home/welcome",
        method: "PATCH",
        body,
      }),
    }),

    // update info
    updateInfo: builder.mutation({
      query: (body) => ({
        url: "home/info",
        method: "PATCH",
        body,
      }),
    }),

    // update home-treatment
    updateHomeTreatment: builder.mutation({
      query: (body) => ({
        url: "home/home-treatment",
        method: "PATCH",
        body,
      }),
    }),

    // get page by type
    getPageByType: builder.query({
      query: (type: string) => ({
        url: `page/type/${type}`,
      }),
    }),

    // remove hero files
    removeHeroFiles: builder.mutation({
      query: (body) => ({
        url: "home/remove/hero-files",
        method: "PATCH",
        body,
      }),
    }),
  }),
});

export const {
  useUpdateHeroMutation,
  useLazyGetPageByTypeQuery,
  useRemoveHeroFilesMutation,
  useUpdateWelcomeMutation,
  useUpdateInfoMutation,
  useUpdateHomeTreatmentMutation,
} = homeApiSlice;
