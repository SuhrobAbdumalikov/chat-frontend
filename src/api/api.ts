import {SERVER_URL, TagTypes} from '@/constants'
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${SERVER_URL}/api`,
    prepareHeaders: (headers: any) => {
      const token = localStorage.getItem('access')

      if (token) {
        headers.set('authorization', token)
      }

      headers.set('Accept', 'application/json')
      return headers
    },
    async responseHandler(response) {
      const data = await response.json()
      return data.data
    },
  }),
  tagTypes: Object.values(TagTypes),
  endpoints: () => ({}),
})
