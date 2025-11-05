import {
  acceptContactRequestAPI,
  cancelContactRequestAPI,
  clearChatsAPI,
  deleteContactAPI,
  getMessagesAPI,
  getUserForSidebarAPI,
  postMessageAPI,
  rejectContactRequestAPI,
  searchUsersAPI,
  sendContactRequestAPI,
} from "@/api/message";
import { errorMessage, successMessage } from "@/utils/helper";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const useSidebarChats = () => {
  return useQuery({
    queryKey: ["sidebarChats"],
    queryFn: () => getUserForSidebarAPI(),
    // Keep the data fresh for a long time (e.g., 1 hour)
    staleTime: 60 * 60 * 1000, // 1 hour
    // Disable auto refetch on window focus
    refetchOnWindowFocus: false,
    // Optional: retry only once if it fails
    retry: 1,
  });
};

export const useGetMessages = (chatId: string | string[]) => {
  const normalizedChatId = Array.isArray(chatId) ? chatId[0] : chatId;

  return useQuery({
    queryKey: ["userChats", normalizedChatId],
    queryFn: () => getMessagesAPI(normalizedChatId),
    enabled:
      !!normalizedChatId &&
      normalizedChatId !== "" &&
      normalizedChatId !== "undefined" &&
      normalizedChatId.length > 0, // Additional length check
    refetchOnWindowFocus: false,
    retry: 3,
  });
};

// Fixed: Use useMutation instead of useQuery for sending messages
export const useSendMessage = (chatId: string | string[]) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageData: any) => postMessageAPI(chatId, messageData),
    onSuccess: () => {
      // Invalidate and refetch the messages query after successful send
      queryClient.invalidateQueries({ queryKey: ["userChats", chatId] });
    },
    onError: (error) => {
      console.error("Failed to send message:", error);
    },
  });
};

export const useSearchUsers = (query: string) => {
  return useQuery({
    queryKey: ["searchUsers", query],
    queryFn: () => searchUsersAPI(query),
    enabled: !!query && query.trim().length > 0, // only run if there's a non-empty query
    staleTime: 5 * 60 * 1000, // optional: 5 mins
    retry: 1,
  });
};

export const useSendContactRequest = () => {
  return useMutation({
    mutationFn: (contactId: string) => sendContactRequestAPI(contactId),
    onSuccess: () => {
      successMessage("Contact request sent successfully!");
      // Optional: invalidate queries if needed
    },
    onError: (error: any) => {
      console.error("Send request error:", error);
      errorMessage(error?.response?.data?.message || "Failed to send contact request");
    },
  });
};

export const useCancelContactRequest = () => {
  return useMutation({
    mutationFn: (contactId: string) => cancelContactRequestAPI(contactId),
    onSuccess: (data) => {
      successMessage(data?.message || "Contact request removed successfully!");
      // Optional: invalidate queries if needed
    },
    onError: (error: any) => {
      console.error("cancel request error:", error);
      errorMessage(error?.response?.data?.message || "Failed to cancel contact request");
    },
  });
};

export const useAcceptContactRequest = () => {
  return useMutation({
    mutationFn: (requesterId: string) => acceptContactRequestAPI(requesterId),
    onSuccess: (data) => {
      successMessage(data?.message || "Contact added successfully!");
      // Optional: invalidate queries if needed
    },
    onError: (error: any) => {
      console.error("accept request error:", error);
      errorMessage(error?.response?.data?.message || "Failed to accept contact request");
    },
  });
};
export const useRejectContactRequest = () => {
  return useMutation({
    mutationFn: (requesterId: string) => rejectContactRequestAPI(requesterId),
    onSuccess: (data) => {
      successMessage(data?.message || "removed successfully!");
      // Optional: invalidate queries if needed
    },
    onError: (error: any) => {
      console.error("reject request error:", error);
      errorMessage(error?.response?.data?.message || "Failed to reject contact request");
    },
  });
};

export const useDeleteContact = () => {
  return useMutation({
    mutationFn: (contactId: string) => deleteContactAPI(contactId),
    onSuccess: (data) => {
      successMessage(data?.message || "Contact removed successfully!");
      // Optional: invalidate queries if needed
    },
    onError: (error: any) => {
      console.error("reject request error:", error);
      errorMessage(error?.response?.data?.message || "Failed to reject contact request");
    },
  });
};
export const useClearChats = () => {
  return useMutation({
    mutationFn: (contactId: string) => clearChatsAPI(contactId),
    onSuccess: (data) => {
      successMessage(data?.message || "Contact removed successfully!");
      // Optional: invalidate queries if needed
    },
    onError: (error: any) => {
      console.error("reject request error:", error);
      errorMessage(error?.response?.data?.message || "Failed to reject contact request");
    },
  });
};
