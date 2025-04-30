import {TagTypes} from '@/constants'
import {baseApi} from './api'
import {
  GetChatMessagesRequest,
  GetChatMessagesResponse,
  GetChatsRequest,
  GetChatsResponse,
  GetMeResponse,
  SenMessageRequest,
  SenMessageResponse,
} from './types'

export const chatApi = baseApi.injectEndpoints({
  endpoints: build => ({
    // GET ME
    getMe: build.query<GetMeResponse, void>({
      query: () => ({
        url: '/me',
        method: 'GET',
      }),
      providesTags: [TagTypes.user],
    }),

    // GET CHATS
    getChats: build.query<GetChatsResponse[], GetChatsRequest>({
      query: params => ({
        url: '/chats',
        method: 'GET',
        params,
      }),
      providesTags: [TagTypes.chats],
    }),

    // GET CHAT MESSAGES
    getChatMessages: build.query<GetChatMessagesResponse[], GetChatMessagesRequest>({
      query: ({id}) => ({
        url: `/chat/${id}`,
        method: 'GET',
      }),
      providesTags: [TagTypes.messages],
    }),

    // SEND MESSAGE
    sendMessage: build.mutation<SenMessageResponse, SenMessageRequest>({
      query: body => ({
        url: '/message',
        method: 'POST',
        body,
      }),
      invalidatesTags: [TagTypes.chats],
    }),
  }),
  overrideExisting: true,
})

export const {
  useGetMeQuery,
  useGetChatsQuery,
  useGetChatMessagesQuery,

  // Lazy
  useLazyGetMeQuery,
  useLazyGetChatsQuery,
  useLazyGetChatMessagesQuery,

  // Mutation
  useSendMessageMutation,
} = chatApi
