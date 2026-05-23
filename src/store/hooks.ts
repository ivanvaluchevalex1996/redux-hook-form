import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './store'

/** 4. Типизированные хуки для компонентов */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
