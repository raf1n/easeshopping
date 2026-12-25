import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { makeStore } from '@/store/store';
import { selectUser, sessionStarted } from '../sessionSlice';
import { VerifyEmail } from './VerifyEmail';

const router = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock('next/navigation', () => ({ useRouter: () => router }));

const message = 'Your email address is confirmed';
const user = { slug: 'alice', email: 'alice@example.com', fullName: 'Alice', role: 'buyer' as const };
const session = { ...user, userId: '1', accessToken: 'access', refreshToken: 'refresh' };

async function confirm(answer: object, status = 201, store = makeStore()) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => Response.json(answer, { status })),
  );
  render(
    <Provider store={store}>
      <VerifyEmail token="token" />
    </Provider>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Confirm my email' }));
  return store;
}

describe('VerifyEmail', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    router.replace.mockClear();
  });

  it('signs the customer in and opens the shop', async () => {
    const store = await confirm({ message, session });
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith('/'));
    expect(selectUser(store.getState())).toMatchObject(user);
  });

  it('replaces the account that was signed in, and forgets what it had loaded', async () => {
    const store = makeStore();
    const other = { ...user, slug: 'bob', email: 'bob@example.com' };
    store.dispatch(sessionStarted({ accessToken: 'a', refreshToken: 'r', user: other }));
    await confirm({ message, session }, 201, store);
    await waitFor(() => expect(selectUser(store.getState())).toMatchObject(user));
    expect(store.getState().api.mutations).toEqual({});
  });

  it('offers the login page when the account cannot be signed in here', async () => {
    const store = await confirm({ message });
    expect((await screen.findByRole('link', { name: 'Log in' })).getAttribute('href')).toBe('/login');
    expect(selectUser(store.getState())).toBeNull();
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('says why a used link does not work', async () => {
    await confirm({ message: 'This link has expired or was already used' }, 400);
    expect((await screen.findByRole('alert')).textContent).toMatch(/expired or was already used/);
  });
});
