import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeStore } from '@/store/store';
import { SearchForm } from './SearchForm';

const push = vi.hoisted(() => vi.fn());
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

const siteData = {
  categories: [{ catSlug: 'fashion', catName: 'Fashion' }],
  subCategories: [],
  brands: [{ slug: 'sari_house', name: 'Sari House' }],
};
const saree = { slug: 'jamdani', productName: 'Jamdani Saree', imageURL: [], price: 8500, offerPrice: 7900 };

let productRequests: URL[];

function answerWith(products: unknown[]) {
  productRequests = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (request: Request) => {
      const url = new URL(request.url);
      if (url.pathname === '/wo-user') return Response.json(siteData);
      productRequests.push(url);
      return Response.json({ items: products, total: products.length });
    }),
  );
}

function renderForm() {
  render(
    <Provider store={makeStore()}>
      <SearchForm />
    </Provider>,
  );
  return screen.getByRole('combobox', { name: 'Search products' });
}

describe('SearchForm', () => {
  beforeEach(() => {
    answerWith([saree]);
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    push.mockReset();
  });

  it('suggests products and brands while typing, with one request for the whole word', async () => {
    await userEvent.type(renderForm(), 'sar');

    const product = await screen.findByRole('option', { name: /Jamdani Saree/ });
    expect(product.getAttribute('href')).toBe('/products/jamdani');
    expect(screen.getByRole('option', { name: /Sari House/ }).getAttribute('href')).toBe('/products?brands=sari_house');
    expect(productRequests.map((url) => url.searchParams.get('search'))).toEqual(['sar']);
  });

  it('suggests nothing for a single letter', async () => {
    await userEvent.type(renderForm(), 's');
    await new Promise((resolve) => setTimeout(resolve, 400));
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(productRequests).toEqual([]);
  });

  it('opens the suggestion chosen with the arrow keys', async () => {
    const input = renderForm();
    await userEvent.type(input, 'sar');
    const product = await screen.findByRole('option', { name: /Jamdani Saree/ });

    await userEvent.keyboard('{ArrowDown}');
    expect(product.getAttribute('aria-selected')).toBe('true');
    expect(input.getAttribute('aria-activedescendant')).toBe(product.id);

    await userEvent.keyboard('{Enter}');
    expect(push).toHaveBeenCalledExactlyOnceWith('/products/jamdani');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('keeps the chosen suggestion when new ones arrive above it', async () => {
    const input = renderForm();
    await screen.findByRole('option', { name: 'Fashion' });
    await userEvent.type(input, 'sar');
    const brand = await screen.findByRole('option', { name: /Sari House/ });
    if (!screen.queryByRole('option', { name: /Jamdani/ })) await userEvent.keyboard('{ArrowDown}');
    await screen.findByRole('option', { name: /Jamdani Saree/ });
    expect(brand.getAttribute('aria-selected')).toBe('true');
  });

  it('shows all results with Enter when no suggestion is chosen', async () => {
    await userEvent.type(renderForm(), 'red saree{Enter}');
    expect(push).toHaveBeenCalledExactlyOnceWith('/products?search=red+saree');
  });

  it('closes with Escape and keeps the text', async () => {
    const input = renderForm();
    await userEvent.type(input, 'sar');
    await screen.findByRole('listbox');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect((input as HTMLInputElement).value).toBe('sar');
  });

  it('says so when nothing matches', async () => {
    answerWith([]);
    await userEvent.type(renderForm(), 'zzz');
    expect(await screen.findByText('No products match “zzz”')).toBeTruthy();
  });

  it('looks only in the chosen category', async () => {
    const input = renderForm();
    await screen.findByRole('option', { name: 'Fashion' });
    await userEvent.selectOptions(screen.getByLabelText('Category'), 'fashion');
    await userEvent.type(input, 'sar');
    await screen.findByRole('option', { name: /Jamdani Saree/ });
    expect(productRequests[0]?.searchParams.get('categories')).toBe('fashion');
    await userEvent.keyboard('{Enter}');
    expect(push).toHaveBeenCalledExactlyOnceWith('/products?categories=fashion&search=sar');
  });
});
