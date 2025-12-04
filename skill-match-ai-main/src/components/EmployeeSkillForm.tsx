import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Employee, Skill } from '@/types';
import { Loader2 } from 'lucide-react';

interface EmployeeSkillFormProps {
  onSuccess?: () => void;
}

export const EmployeeSkillForm = ({ onSuccess }: EmployeeSkillFormProps) => {
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [formData, setFormData] = useState({
    empId: '',
    skillId: '',
    proficiency: 'Beginner',
  });

  useEffect(() => {
    fetchEmployees();
    fetchSkills();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employee');
      setEmployees(response.data);
    } catch (error) {
      toast.error('Failed to fetch employees');
    }
  };

  const fetchSkills = async () => {
    try {
      const response = await api.get('/skill');
      setSkills(response.data);
    } catch (error) {
      toast.error('Failed to fetch skills');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.empId || !formData.skillId) {
      toast.error('Please select employee and skill');
      return;
    }

    setLoading(true);
    try {
      await api.post('/employee-skill', {
        empId: parseInt(formData.empId),
        skillId: parseInt(formData.skillId),
        proficiency: formData.proficiency,
      });
      toast.success('Skill assigned to employee successfully!');
      setFormData({ empId: '', skillId: '', proficiency: 'Beginner' });
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to assign skill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 shadow-smooth">
      <h2 className="text-2xl font-bold mb-6">Assign Skill to Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Employee</Label>
          <Select value={formData.empId} onValueChange={(value) => setFormData({ ...formData, empId: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select employee" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {employees.map((emp) => (
                <SelectItem key={emp.empId} value={emp.empId!.toString()}>
                  {emp.name} - {emp.department}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Skill</Label>
          <Select value={formData.skillId} onValueChange={(value) => setFormData({ ...formData, skillId: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select skill" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {skills.map((skill) => (
                <SelectItem key={skill.skillId} value={skill.skillId!.toString()}>
                  {skill.skillName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Proficiency Level</Label>
          <Select value={formData.proficiency} onValueChange={(value) => setFormData({ ...formData, proficiency: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
              <SelectItem value="Expert">Expert</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Assign Skill
        </Button>
      </form>
    </Card>
  );
};
