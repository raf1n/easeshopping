'use client';

import { useEffect } from 'react';
import { baseApi } from '@/store/baseApi';
import { useAppDispatch } from '@/store/hooks';

/** The backend emptied the cart when the payment arrived. */
export function RefreshAfterPayment() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(baseApi.util.invalidateTags(['Cart', 'Order']));
  }, [dispatch]);
  return null;
}
