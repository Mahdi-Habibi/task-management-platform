import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import TaskBoard from "../components/TaskBoard.jsx";
import { fetchProject } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const ProjectPage = () => {
  const { id } = useParams();
  const { token } = useAuth();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await fetchProject(token, id);
      setProject(data);
    };
    load();
  }, [id]);

  return (
    <Layout>
      <div className="space-y-4">
        {project ? (
          <>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{project.name}</h1>
              <p className="text-gray-600">{project.description}</p>
            </div>
            <TaskBoard projectId={id} />
          </>
        ) : (
          <p>Loading project...</p>
        )}
      </div>
    </Layout>
  );
};

export default ProjectPage;
