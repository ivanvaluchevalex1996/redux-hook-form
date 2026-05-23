import {
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit'

export type User = {
  id: number
  name: string
  email: string
}

type UsersState = {
  items: User[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: UsersState = {
  items: [],
  status: 'idle',
  error: null,
}

/** 1. Асинхронщина: запрос и dispatch pending / fulfilled / rejected */
export const fetchUsers = createAsyncThunk(
  'users/fetchAll',
  async (_, { rejectWithValue }) => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!res.ok) {
      return rejectWithValue(`HTTP ${res.status}`)
    }
    const data = (await res.json()) as User[]
    return data
  },
)

/** 2. Синхронщина: как меняется state при каждом экшене */
const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          (action.payload as string) ?? action.error.message ?? 'Ошибка'
      })
  },
})

export const usersReducer = usersSlice.reducer
