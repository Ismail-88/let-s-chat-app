export interface SignupPayload {
  fullname: string;
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email?: string;
  username?: string;
  password: string;
}

export interface Message {
  _id: string;
  senderId: string;
  receiverId: string;
  text?: string;
  image?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface User {
  _id: string;
  fullname: string;
  avatar?: string;
  username: string;
}

export interface Chat {
  _id: string;
  participants: string[];
  lastMessage?: string;
  // Add any other properties your chat objects have
}
export interface ApiUserResponse {
  data: User;
}
