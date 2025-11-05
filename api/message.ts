import { authenticatedRequest } from "./authenticatedRequest";

export const getUserForSidebarAPI = () =>
  authenticatedRequest({
    url: `/api/message/contacts`,
    method: "GET",
  });

export const getMessagesAPI = (chatId: string | string[]) =>
  authenticatedRequest({
    url: `/api/message/${chatId}`,
    method: "GET",
  });

export const postMessageAPI = (chatId: string | string[], data: FormData) =>
  authenticatedRequest({
    url: `/api/message/send/${chatId}`,
    method: "POST",
    data,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const searchUsersAPI = (query: string) =>
  authenticatedRequest({
    url: `/api/message/search-users?query=${encodeURIComponent(query)}`,
    method: "GET",
  });

export const sendContactRequestAPI = (contactId: string) =>
  authenticatedRequest({
    url: `/api/message/send-contact-request`,
    method: "POST",
    data: { contactId },
  });

export const cancelContactRequestAPI = (contactId: string) =>
  authenticatedRequest({
    url: `/api/message/cancel-contact-request`,
    method: "POST",
    data: { contactId },
  });

export const acceptContactRequestAPI = (requesterId: string) =>
  authenticatedRequest({
    url: `/api/message/accept-contact-request`,
    method: "POST",
    data: { requesterId },
  });
export const rejectContactRequestAPI = (requesterId: string) =>
  authenticatedRequest({
    url: `/api/message/reject-contact-request`,
    method: "POST",
    data: { requesterId },
  });
export const deleteContactAPI = (contactId: string) =>
  authenticatedRequest({
    url: `/api/message/remove-contact`,
    method: "DELETE",
    data: { contactId },
  });

export const clearChatsAPI = (contactId: string) =>
  authenticatedRequest({
    url: `/api/message/clear-chat`,
    method: "DELETE",
    data: { contactId },
  });
