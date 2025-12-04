import React, { useEffect, useState } from "react";
import api from "@/lib/api";

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
  yearsOfExperience: number;
  skills: string[];
}

const EmployeesPage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newEmployee, setNewEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    position: "",
    yearsOfExperience: 0,
    skills: [] as string[],
  });

  // Fetch employees on mount
  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await api.fetchEmployees();
      setEmployees(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewEmployee(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const created = await api.createEmployee(newEmployee);
      setEmployees(prev => [...prev, created]);
      setNewEmployee({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        position: "",
        yearsOfExperience: 0,
        skills: [],
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to create employee");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Employees</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <table className="w-full border mb-4">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 py-1">ID</th>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Email</th>
              <th className="border px-2 py-1">Department</th>
              <th className="border px-2 py-1">Position</th>
              <th className="border px-2 py-1">Experience</th>
              <th className="border px-2 py-1">Skills</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td className="border px-2 py-1">{emp.id}</td>
                <td className="border px-2 py-1">{emp.firstName} {emp.lastName}</td>
                <td className="border px-2 py-1">{emp.email}</td>
                <td className="border px-2 py-1">{emp.department}</td>
                <td className="border px-2 py-1">{emp.position}</td>
                <td className="border px-2 py-1">{emp.yearsOfExperience}</td>
                <td className="border px-2 py-1">{emp.skills.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2 className="text-xl font-bold mb-2">Add New Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input name="firstName" placeholder="First Name" value={newEmployee.firstName} onChange={handleChange} className="border p-1 w-full" />
        <input name="lastName" placeholder="Last Name" value={newEmployee.lastName} onChange={handleChange} className="border p-1 w-full" />
        <input name="email" placeholder="Email" value={newEmployee.email} onChange={handleChange} className="border p-1 w-full" />
        <input name="department" placeholder="Department" value={newEmployee.department} onChange={handleChange} className="border p-1 w-full" />
        <input name="position" placeholder="Position" value={newEmployee.position} onChange={handleChange} className="border p-1 w-full" />
        <input type="number" name="yearsOfExperience" placeholder="Years of Experience" value={newEmployee.yearsOfExperience} onChange={handleChange} className="border p-1 w-full" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">Add Employee</button>
      </form>
    </div>
  );
};

export default EmployeesPage;
