import React, { useEffect, useState } from "react";
import api from "@/lib/api";

interface JobRole {
  id: number;
  title: string;
  description: string;
  department: string;
  location: string;
  status: string;
  minYearsExperience: number;
  maxYearsExperience: number;
  requiredSkills: string[];
}

const JobRolesPage: React.FC = () => {
  const [jobRoles, setJobRoles] = useState<JobRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchJobRoles() {
      try {
        const roles = await api.fetchJobRoles();
        console.log("[JobRolesPage] fetched roles:", roles);
        setJobRoles(roles);
        setLoading(false);
      } catch (err: any) {
        console.error("[JobRolesPage] Failed to fetch job roles:", err);
        setError(err.message || "Failed to fetch job roles");
        setLoading(false);
      }
    }

    fetchJobRoles();
  }, []);

  if (loading) return <p>Loading job roles...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Job Roles</h1>
      {jobRoles.length === 0 ? (
        <p>No job roles found.</p>
      ) : (
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-3 py-2">Title</th>
              <th className="border px-3 py-2">Department</th>
              <th className="border px-3 py-2">Location</th>
              <th className="border px-3 py-2">Status</th>
              <th className="border px-3 py-2">Experience</th>
              <th className="border px-3 py-2">Required Skills</th>
            </tr>
          </thead>
          <tbody>
            {jobRoles.map((role) => (
              <tr key={role.id}>
                <td className="border px-3 py-2">{role.title}</td>
                <td className="border px-3 py-2">{role.department}</td>
                <td className="border px-3 py-2">{role.location}</td>
                <td className="border px-3 py-2">{role.status}</td>
                <td className="border px-3 py-2">
                  {role.minYearsExperience} - {role.maxYearsExperience} yrs
                </td>
                <td className="border px-3 py-2">{role.requiredSkills.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default JobRolesPage;

