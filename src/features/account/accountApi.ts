import { sessionUserChanged } from '@/features/auth/sessionSlice';
import { baseApi } from '@/store/baseApi';
import type { User } from '@/types/api';

export interface PersonalInfo {
  name: string;
  avatar?: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  address: string;
}

const accountApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAccount: build.query<User, string>({
      query: (userSlug) => `/users/private/${userSlug}`,
      providesTags: ['Account'],
    }),
    updatePersonalInfo: build.mutation<User, { email: string; info: PersonalInfo }>({
      query: ({ email, info }) => ({
        url: '/users/update-profile-info',
        method: 'PATCH',
        params: { email },
        body: info,
      }),
      invalidatesTags: ['Account'],
      onQueryStarted: async (_change, { dispatch, queryFulfilled }) => {
        const response = await queryFulfilled.catch(() => null);
        if (!response) return;
        const { fullName, avatar } = response.data;
        dispatch(sessionUserChanged({ fullName, avatar }));
      },
    }),
  }),
});

export const { useGetAccountQuery, useUpdatePersonalInfoMutation } = accountApi;
