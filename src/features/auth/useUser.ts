import { useAppSelector } from '@/store/hooks';
import { selectUser } from './sessionSlice';

/** The signed-in customer, or null. */
export const useUser = () => useAppSelector(selectUser);
