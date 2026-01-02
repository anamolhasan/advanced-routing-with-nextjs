import React from "react";

type DashboardLayoutProps = {
  children: React.ReactNode;
  invoices: React.ReactNode;
  revenue: React.ReactNode;
  users: React.ReactNode;
  notifications:React.ReactNode;
};

const DashboardLayout = ({
  children,
  invoices,
  revenue,
  users,
  notifications
}: DashboardLayoutProps) => {
  return (
    <div className="flex min-h-screen">
      <div className="w-56 border p-5">Sidebar</div>
      <div className="border w-full p-5">
        <div className="">{children}</div>
        <div className="flex gap-5 justify-between border-b pb-5">
          <div>{users}</div>
          <div>{invoices}</div>
        </div>
        <div className="pt-8">
          <div>{revenue}</div>
          <div>{notifications}</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
