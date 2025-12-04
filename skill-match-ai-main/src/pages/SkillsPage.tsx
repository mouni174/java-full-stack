// src/pages/SkillsPage.tsx
import React, { useEffect, useState } from "react";
import { skillAPI } from "@/lib/api";

interface Skill {
  id: number;
  name: string;
  description?: string;
  category?: string;
  createdAt?: string;
}

const SkillsPage: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch skills from backend
  const fetchSkills = async () => {
    try {
      setLoading(true);
      const data = await skillAPI.getAll();
      setSkills(data);
      setError(null);
    } catch (err: any) {
      console.error("Failed to fetch skills:", err);
      setError(err.message || "Error fetching skills");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // Add a new skill
  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    try {
      setLoading(true);
      const newSkill = await skillAPI.create({
        name,
        description,
        category,
      });
      setSkills((prev) => [...prev, newSkill]);
      setName("");
      setDescription("");
      setCategory("");
      setError(null);
    } catch (err: any) {
      console.error("Failed to add skill:", err);
      setError(err.message || "Error adding skill");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Skills</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form onSubmit={handleAddSkill} className="mb-6 space-y-2">
        <div>
          <input
            type="text"
            placeholder="Skill Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded w-full"
            required
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Category (TECHNICAL/SOFT_SKILL)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Skill"}
        </button>
      </form>

      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">Category</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill.id}>
              <td className="border px-4 py-2">{skill.id}</td>
              <td className="border px-4 py-2">{skill.name}</td>
              <td className="border px-4 py-2">{skill.description || "-"}</td>
              <td className="border px-4 py-2">{skill.category || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SkillsPage;
