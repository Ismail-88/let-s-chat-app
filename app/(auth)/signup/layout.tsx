import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Signup",
  description: "",
};

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <>{children}</>;
};

export default Layout;
