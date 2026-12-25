import { baseApi } from '@/store/baseApi';
import type { MegaMenuColumn, SiteData } from '@/types/api';

const siteApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Categories, subcategories and brands, for the menus and filters. */
    getSiteData: build.query<SiteData, void>({ query: () => '/wo-user', keepUnusedDataFor: 600 }),
    getMegaMenu: build.query<MegaMenuColumn[], void>({
      query: () => '/mega-menu-categories/header',
      keepUnusedDataFor: 600,
    }),
  }),
});

export const { useGetSiteDataQuery, useGetMegaMenuQuery } = siteApi;
