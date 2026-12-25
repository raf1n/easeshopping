import type { components } from './api.generated';

/** The shapes the backend sends and accepts. Run `npm run api:types` after the backend changes. */
type Schemas = components['schemas'];

export type Address = Schemas['Address'];
export type AddressInput = Schemas['AddressDto'];
export type Advertisement = Schemas['Advertisement'];
export type Blog = Schemas['Blog'];
export type BlogCategory = Schemas['BlogCategory'];
export type BlogComment = Schemas['PublicBlogComment'];
export type Brand = Schemas['Brand'];
export type CartProduct = Schemas['CartProduct'];
export type Category = Schemas['Category'];
export type Coupon = Schemas['Coupon'];
export type FlashSale = Schemas['FlashSale'];
export type HomePage = Schemas['HomePage'];
export type LoginResponse = Schemas['LoginResponse'];
export type MegaMenuColumn = Schemas['MegaMenuColumn'];
export type Message = Schemas['MessageResponse'];
export type NewOrder = Schemas['CreateOrderDto'];
export type NewReview = Schemas['CreateReviewDto'];
export type OrderDetails = Schemas['OrderDetails'];
export type OrderedProduct = Schemas['OrderedProduct'];
export type OrderStatus = OrderDetails['orderStatus'];
export type PlacedOrder = Schemas['PlacedOrder'];
export type PopularCategory = Schemas['PopularCategory'];
export type Product = Schemas['Product'];
export type PublicReview = Schemas['PublicReview'];
export type PublicSeller = Schemas['PublicSeller'];
export type ReviewWithProduct = Schemas['ReviewWithProduct'];
export type SellerApplication = Schemas['SellerApplication'];
export type SellerApplicationInput = Schemas['ApplyAsSellerDto'];
export type Seo = Schemas['Seo'];
export type ShopPage = Schemas['ShopPage'];
export type ShopProducts = Schemas['ShopProducts'];
export type SiteData = Schemas['SiteData'];
export type Slider = Schemas['Slider'];
export type SubCategory = Schemas['SubCategory'];
export type Tokens = Schemas['TokensResponse'];
export type VerifiedEmail = Schemas['VerifyEmailResponse'];
export type UploadForm = Schemas['UploadForm'];
export type User = Schemas['User'];
export type WishlistProduct = Schemas['WishlistProduct'];

export interface Page<Item> {
  items: Item[];
  total: number;
}

export interface PageQuery {
  /** Counts from 0. */
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortType?: 'asc' | 'desc';
}
