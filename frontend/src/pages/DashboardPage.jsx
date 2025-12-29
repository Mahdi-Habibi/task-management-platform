import React from "react";
import Layout from "../components/Layout.jsx";
import ProjectList from "../components/ProjectList.jsx";

const DashboardPage = () => {
  return (
    <Layout>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
          <p className="text-gray-600">Create and manage your workspaces.</p>
        </div>
        <ProjectList />
      </div>
    </Layout>
  );
};

export default DashboardPage;
