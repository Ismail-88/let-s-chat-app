import { MessageSquare, Search, UserRoundCog, Contact, SquarePlay, Receipt } from "lucide-react";

export const chats = [
  {
    id: 1,
    name: "Sarah Johnson",
    lastMessage: "Hey! How was your day?",
    time: "2:30 PM",
    unread: 2,
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    online: true,
    typing: false,
  },
  {
    id: 2,
    name: "Team Design",
    lastMessage: "John: Great work on the new design!",
    time: "1:45 PM",
    unread: 0,
    avatar: null,
    online: false,
    typing: false,
    isGroup: true,
  },
  {
    id: 3,
    name: "Alex Chen",
    lastMessage: "Thanks for the help yesterday",
    time: "12:30 PM",
    unread: 0,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    online: true,
    typing: true,
  },
  {
    id: 4,
    name: "Mom",
    lastMessage: "Don't forget dinner this Sunday!",
    time: "11:15 AM",
    unread: 1,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    online: false,
    typing: false,
  },
  {
    id: 5,
    name: "Project Alpha",
    lastMessage: "Meeting scheduled for tomorrow",
    time: "10:30 AM",
    unread: 0,
    avatar: null,
    online: false,
    typing: false,
    isGroup: true,
  },
  {
    id: 6,
    name: "Emily Davis",
    lastMessage: "See you at the coffee shop!",
    time: "Yesterday",
    unread: 0,
    avatar:
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face",
    online: false,
    typing: false,
  },
];

export const navigationItems = [
  // { id: "home", icon: Home, label: "Home", link: "/chats" },
  { id: "messages", icon: MessageSquare, label: "Messages", link: "/chats", isLargeScreen: true },
  { id: "search", icon: Search, label: "Search", link: "/search", isLargeScreen: true },
  { id: "shots", icon: SquarePlay, label: "Shots", link: "/shots", isLargeScreen: true },
  { id: "contact", icon: Contact, label: "Contacts", link: "/contacts", isLargeScreen: true },
  { id: "bills", icon: Receipt, label: "Bill Borad", link: "/bill-borad", isLargeScreen: true },
  { id: "profile", icon: UserRoundCog, label: "Profile", link: "/profile", isLargeScreen: false },
];
