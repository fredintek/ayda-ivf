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

    // get page by type
    getPageByType: builder.query({
      query: (type: string) => ({
        url: `page/type/${type}`,
      }),
    }),
  }),
});

export const { useUpdateHeroMutation, useLazyGetPageByTypeQuery } =
  homeApiSlice;
