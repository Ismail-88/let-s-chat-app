import React from "react";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactElement;
}>) => {
  return <>{children}</>;
};

export default Layout;
