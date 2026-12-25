import { baseApi } from '@/store/baseApi';
import type { LoginResponse, Message, Tokens, VerifiedEmail } from '@/types/api';
import { selectUser, sessionEnded, sessionStarted, tokensRenewed, type Session, type SessionState } from './sessionSlice';

interface Credentials {
  email: string;
  password: string;
}

function toSession({ accessToken, refreshToken, slug, email, fullName, role, avatar }: LoginResponse): Session {
  return { accessToken, refreshToken, user: { slug, email, fullName, role, avatar } };
}

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    register: build.mutation<Message, Credentials & { fullName: string }>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
    }),
    verifyEmail: build.mutation<VerifiedEmail, { token: string }>({
      query: (body) => ({ url: '/auth/verify-email', method: 'POST', body }),
      onQueryStarted: async (_body, { dispatch, getState, queryFulfilled }) => {
        const response = await queryFulfilled.catch(() => null);
        if (!response?.data.session) return;
        const replacesUser = selectUser(getState() as unknown as { session: SessionState }) !== null;
        dispatch(sessionStarted(toSession(response.data.session)));
        // The cart and orders in memory belong to the account that was signed in before.
        if (replacesUser) dispatch(baseApi.util.resetApiState());
      },
    }),
    resendVerification: build.mutation<Message, { email: string }>({
      query: (body) => ({ url: '/auth/resend-verification', method: 'POST', body }),
    }),
    login: build.mutation<LoginResponse, Credentials>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      onQueryStarted: async (_credentials, { dispatch, queryFulfilled }) => {
        const response = await queryFulfilled.catch(() => null);
        if (response) dispatch(sessionStarted(toSession(response.data)));
      },
    }),
    logout: build.mutation<Message, { refreshToken: string }>({
      query: (body) => ({ url: '/auth/logout', method: 'POST', body }),
      // Signs out in this browser even when the server cannot be reached.
      onQueryStarted: async (_body, { dispatch, queryFulfilled }) => {
        await queryFulfilled.catch(() => null);
        dispatch(sessionEnded());
        dispatch(baseApi.util.resetApiState());
      },
    }),
    forgotPassword: build.mutation<Message, { email: string }>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', body }),
    }),
    resetPassword: build.mutation<Message, { token: string; password: string }>({
      query: (body) => ({ url: '/auth/reset-password', method: 'POST', body }),
    }),
    changePassword: build.mutation<Tokens, { currentPassword: string; newPassword: string }>({
      query: (body) => ({ url: '/auth/change-password', method: 'POST', body }),
      onQueryStarted: async (_body, { dispatch, queryFulfilled }) => {
        const response = await queryFulfilled.catch(() => null);
        if (response) dispatch(tokensRenewed(response.data));
      },
    }),
  }),
});

export const {
  useRegisterMutation,
  useVerifyEmailMutation,
  useResendVerificationMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApi;
