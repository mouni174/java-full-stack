
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/api";

/**
 * Safe fetch wrapper
 */
async function safeFetch(path: string, opts?: RequestInit) {
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;
  console.log("[api] requesting:", opts?.method || "GET", url);

  try {
    const res = await fetch(url, opts);
    const text = await res.text();

    // Try parsing JSON, fallback to text
    const data = (() => {
      try {
        return JSON.parse(text);
      } catch {
        return text;
      }
    })();

    if (!res.ok) {
      const msg =
        (data && typeof data === "object" && (data.message || data.error)) ||
        data ||
        `Request failed ${res.status}`;
      throw new Error(String(msg));
    }

    return data;
  } catch (err) {
    console.error("[api] network/error:", err);
    throw err;
  }
}

/** Employees */
export async function fetchEmployees() {
  return safeFetch("/employees");
}

export async function createEmployee(data: any) {
  return safeFetch("/employees", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

/** Skills */
export async function fetchSkills() {
  return safeFetch("/skills");
}

export async function createSkill(data: any) {
  return safeFetch("/skills", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

/** Job Roles */
export async function fetchJobRoles() {
  return safeFetch("/job-roles");
}

export async function createJobRole(data: any) {
  return safeFetch("/job-roles", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

/** Matching / Skill Gap Analysis */
export const matchingAPI = {
  calculate: (employeeId: number, jobId: number) =>
    safeFetch(`/matching/employee/${employeeId}/job/${jobId}`),

  getBestJobsForEmployee: (employeeId: number, limit = 10) =>
    safeFetch(`/matching/employee/${employeeId}/best-jobs?limit=${limit}`),

  getBestCandidatesForJob: (jobId: number, limit = 10) =>
    safeFetch(`/matching/job/${jobId}/best-candidates?limit=${limit}`),
};

/** Messages */
export async function sendMessage(message: any) {
  return safeFetch("/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
}

/** Convenience objects */
export const employeeAPI = { getAll: fetchEmployees, create: createEmployee };
export const skillAPI = { getAll: fetchSkills, create: createSkill };
export const jobRoleAPI = { getAll: fetchJobRoles, create: createJobRole };
export const messageAPI = { send: sendMessage };

/** Default export with convenience methods */
const api = {
  request: async (method: string, path: string, body?: any) => {
    const opts: RequestInit = {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    };
    return safeFetch(path, opts);
  },

  get: (path: string) => api.request("GET", path),
  post: (path: string, body?: any) => api.request("POST", path, body),
  put: (path: string, body?: any) => api.request("PUT", path, body),
  delete: (path: string) => api.request("DELETE", path),

  // Named helpers
  fetchEmployees,
  fetchSkills,
  fetchJobRoles,
  sendMessage,
  employeeAPI,
  skillAPI,
  jobRoleAPI,
  matchingAPI,
  messageAPI,

  // Convenience aliases
  createEmployee,
  createSkill,
  createJobRole,
};

export default api;
