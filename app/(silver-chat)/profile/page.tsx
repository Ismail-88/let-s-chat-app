"use client";
import { useState, ChangeEvent, useEffect } from "react";
import {
  Camera,
  User,
  Mail,
  Calendar,
  Edit3,
  Save,
  X,
  // Bell,
  // Palette,
  // LogOut,
  UserCheck,
} from "lucide-react";
import { useGetCurrentUser, useUpdateProfilePicture, useUpdateUser } from "@/hooks/useAuth";
import dayjs from "dayjs";
import { successMessage } from "@/utils/helper";
import Image from "next/image";

type ProfileData = {
  fullname: string;
  username: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  createdAt: string;
};

const SliverChatProfile = () => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    fullname: "Jason Doe",
    username: "jason_doe",
    email: "jason@gmail.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Software developer passionate about creating amazing user experiences. Love to connect with like-minded people.",
    createdAt: "March 2024",
  });

  const [tempData, setTempData] = useState<ProfileData>(profileData);

  const { data: user, refetch } = useGetCurrentUser();
  const { mutate: updateUser } = useUpdateUser();
  const { mutate: UpdateProfilePicture, isPending: isImageUploading } = useUpdateProfilePicture();
  useEffect(() => {
    setProfileData((prev) => ({ ...prev, ...user?.data }));
  }, [user]);

  const handleUpdate = () => {
    const payload = {
      fullname: tempData.fullname,
      username: tempData.username,
      email: tempData.email,
      bio: tempData.bio,
    };
    updateUser(payload, {
      onSuccess: (data) => {
        refetch();
        successMessage(data?.message || "Profile updated successfully!");
      },
    });
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setTempData(profileData);
  };

  const handleCancel = () => {
    setTempData(profileData);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setTempData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("avatar", file);
    UpdateProfilePicture(formData, {
      onSuccess: (data) => {
        successMessage(data?.message || "Image updated successfully!");
        refetch();
      },
    });
  };
  return (
    <div className="">
      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-gray-900 rounded-2xl p-5 px-7 shadow-xl">
          {/* Profile Photo Section */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <div className="w-32 h-32 bg-gradient-to-br from-violet-500 to-blue-500 rounded-full flex items-center justify-center mb-4 mx-auto relative">
                <div className="relative">
                  {user?.data?.avatar ? (
                    <>
                      <Image
                        src={user?.data?.avatar}
                        alt="Profile"
                        width={128}
                        height={128}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </>
                  ) : (
                    <User className="w-16 h-16 text-gray-200" />
                  )}
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
                <label htmlFor="avatar-upload">
                  <div className="absolute bottom-2 right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600 transition-colors">
                    <Camera className="w-4 h-4 text-white" />
                  </div>
                </label>
              </div>
              <p className="text-gray-400 text-sm">
                {isImageUploading ? "Uploading..." : "Click the camera icon to update your photo"}
              </p>
            </div>
          </div>

          {/* Profile Form */}
          <div className="space-y-5">
            {[
              {
                label: "Full Name",
                icon: <User />,
                field: "fullname",
                type: "text",
              },
              {
                label: "User Name",
                icon: <UserCheck />,
                field: "username",
                type: "text",
              },
              {
                label: "Email Address",
                icon: <Mail />,
                field: "email",
                type: "email",
              },
            ].map((data, i) => (
              <div key={i}>
                <label className="text-sm font-medium mb-2 text-gray-300 flex items-center">
                  <span className="mr-2">{data?.icon}</span>
                  {data?.label}
                </label>
                <input
                  type={data?.type}
                  value={
                    isEditing
                      ? tempData[data?.field as keyof ProfileData]
                      : profileData[data?.field as keyof ProfileData]
                  }
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleInputChange(data?.field as keyof ProfileData, e.target.value)
                  }
                  disabled={!isEditing}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-60"
                />
              </div>
            ))}

            {/* Bio */}
            <div>
              <label className=" text-sm font-medium mb-2 text-gray-300 flex items-center">
                <Edit3 className="w-4 h-4 mr-2" />
                Bio
              </label>
              <textarea
                value={isEditing ? tempData.bio : profileData.bio}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  handleInputChange("bio", e.target.value)
                }
                disabled={!isEditing}
                rows={3}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-60 resize-none"
              />
            </div>

            {/* Join Date */}
            <div>
              <label className="text-sm font-medium mb-2 text-gray-300 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Member Since
              </label>
              <input
                type="text"
                value={dayjs(profileData.createdAt).format("MMMM D, YYYY")}
                disabled
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-400 opacity-60"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="flex items-center cursor-pointer px-6 py-3 bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-lg hover:from-violet-500 hover:to-blue-500 transition-all duration-200"
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  onClick={handleUpdate}
                  className="flex items-center px-6 py-3 bg-gradient-to-r cursor-pointer from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-500 hover:to-emerald-500 transition-all duration-200"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center px-6 py-3 cursor-pointer bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-all duration-200"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>

        {/* Account Status */}
        {/* <div className="mt-8 bg-gray-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-4 text-gray-200">Account Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Account Status</label>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-green-400 font-medium">{activeStatus}</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Account Type</label>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-violet-400" />
                <span className="text-violet-400 font-medium">Premium</span>
              </div>
            </div>
          </div>
        </div> */}

        {/* Quick Actions */}
        {/* <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-gray-800 p-4 rounded-xl hover:bg-gray-700 transition-colors flex items-center space-x-3">
            <Bell className="w-5 h-5 text-violet-400" />
            <span className="text-gray-200">Notifications</span>
          </button>
          <button className="bg-gray-800 p-4 rounded-xl hover:bg-gray-700 transition-colors flex items-center space-x-3">
            <Palette className="w-5 h-5 text-blue-400" />
            <span className="text-gray-200">Themes</span>
          </button>
          <button className="bg-gray-800 p-4 rounded-xl hover:bg-gray-700 transition-colors flex items-center space-x-3 cursor-pointer">
            <LogOut className="w-5 h-5 text-red-400" />
            <span className="text-gray-200">Sign Out</span>
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default SliverChatProfile;
