import React, { useEffect, useState } from "react";
import { Users, Award, TrendingUp, Brain } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import Signup from "@/components/Signup";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchEmployees, fetchSkills, fetchJobRoles, sendMessage } from "@/lib/api";

type Metrics = {
  totalEmployees: number;
  totalSkills: number;
  totalJobRoles: number;
  topSkills: string[];
};

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<Metrics>({
    totalEmployees: 0,
    totalSkills: 0,
    totalJobRoles: 0,
    topSkills: [],
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    Promise.all([fetchEmployees(), fetchSkills(), fetchJobRoles()])
      .then(([employees, skills, jobRoles]) => {
        if (!mounted) return;
        setMetrics({
          totalEmployees: Array.isArray(employees) ? employees.length : 0,
          totalSkills: Array.isArray(skills) ? skills.length : 0,
          totalJobRoles: Array.isArray(jobRoles) ? jobRoles.length : 0,
          topSkills: Array.isArray(skills) ? (skills as any[]).slice(0, 5).map(s => typeof s === "string" ? s : s.name || String(s)) : [],
        });
      })
      .catch((err) => {
        console.error("Dashboard load error:", err);
        setError(String(err?.message || err));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, []);

  const handleSendTestMessage = async () => {
    try {
      await sendMessage({ user: "frontend-test", text: "ping" });
      // optionally show UI feedback
    } catch (err) {
      console.error("sendMessage error:", err);
      setError("Failed to send test message.");
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div>
          <button onClick={handleSendTestMessage} className="btn">
            Send Test Message
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {loading ? (
          <>
            <Card><Skeleton className="h-16 w-full" /></Card>
            <Card><Skeleton className="h-16 w-full" /></Card>
            <Card><Skeleton className="h-16 w-full" /></Card>
            <Card><Skeleton className="h-16 w-full" /></Card>
          </>
        ) : (
          <>
            <MetricCard title="Employees" value={metrics.totalEmployees} icon={<Users />} />
            <MetricCard title="Skills" value={metrics.totalSkills} icon={<Brain />} />
            <MetricCard title="Job Roles" value={metrics.totalJobRoles} icon={<Award />} />
            <MetricCard title="Top Skills" value={metrics.topSkills.join(", ") || "—"} icon={<TrendingUp />} />
          </>
        )}
      </div>

      {error && (
        <Card className="mb-6 p-4 text-red-600">
          {error}
        </Card>
      )}

      <Card className="p-6 mb-6">
        <h2 className="mb-4 text-lg font-medium">Quick Start</h2>
        <ul className="list-disc pl-5">
          <li>Add employees and their skills</li>
          <li>Define job roles and requirements</li>
          <li>Run AI analysis to identify gaps</li>
          <li>Get personalized training plans</li>
        </ul>
      </Card>

      <div className="mt-6">
        <Signup />
      </div>
    </div>
  );
}