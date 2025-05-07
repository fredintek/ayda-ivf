import apiSlice from ".";
import { PaginateDto } from "./interfaces";

export const userApiSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get All Users
    getAllUsers: builder.mutation<any, PaginateDto>({
      query: (paginateObj) => ({
        url: "user/paginate",
        method: "POST",
        body: paginateObj,
      }),
    }),
    // Get User by ID
    getUserById: builder.query({
      query: (id) => `/users/${id}`,
    }),

    // create user
    createUser: builder.mutation({
      query: (body) => ({
        url: "/user",
        method: "POST",
        body,
      }),
    }),

    // Update User details
    updateUser: builder.mutation({
      query: ({ userId, body }) => ({
        url: `/user/${userId}`,
        method: "PATCH",
        body,
      }),
    }),

    // Delete User
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/user/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAllUsersMutation,
  useGetUserByIdQuery,
  useDeleteUserMutation,
  useCreateUserMutation,
  useUpdateUserMutation,
} = userApiSlice;
