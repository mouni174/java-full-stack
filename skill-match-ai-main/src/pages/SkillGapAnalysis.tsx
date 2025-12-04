import React, { useEffect, useState } from "react";
import api from "@/lib/api";

interface SkillGap {
  skill: string;
  employeeProficiency: string;
  requiredProficiency: string;
  gap: string; // e.g., "Missing" or "Low"
}

interface AnalysisResult {
  employeeId: number;
  jobRoleId: number;
  jobTitle: string;
  skillGaps: SkillGap[];
}

interface Props {
  employeeId: number;
  jobRoleId: number;
}

const SkillGapAnalysis: React.FC<Props> = ({ employeeId, jobRoleId }) => {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        const result = await api.matchingAPI.calculate(employeeId, jobRoleId);
        console.log("[SkillGapAnalysis] result:", result);
        setAnalysis(result);
        setLoading(false);
      } catch (err: any) {
        console.error("[SkillGapAnalysis] Failed:", err);
        setError(err.message || "Failed to fetch skill gap analysis");
        setLoading(false);
      }
    }

    fetchAnalysis();
  }, [employeeId, jobRoleId]);

  if (loading) return <p>Loading skill gap analysis...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!analysis) return <p>No analysis data found.</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">
        Skill Gap Analysis for {analysis.jobTitle}
      </h2>

      {analysis.skillGaps.length === 0 ? (
        <p>Employee meets all required skills!</p>
      ) : (
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-3 py-2">Skill</th>
              <th className="border px-3 py-2">Employee Proficiency</th>
              <th className="border px-3 py-2">Required Proficiency</th>
              <th className="border px-3 py-2">Gap</th>
            </tr>
          </thead>
          <tbody>
            {analysis.skillGaps.map((gap, index) => (
              <tr key={index}>
                <td className="border px-3 py-2">{gap.skill}</td>
                <td className="border px-3 py-2">{gap.employeeProficiency}</td>
                <td className="border px-3 py-2">{gap.requiredProficiency}</td>
                <td className="border px-3 py-2">{gap.gap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SkillGapAnalysis;
