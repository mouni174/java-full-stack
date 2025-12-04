import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import api from '@/lib/api';
import { JobRole, Skill } from '@/types';
import { Loader2 } from 'lucide-react';

interface RequiredSkillFormProps {
  onSuccess?: () => void;
}

export const RequiredSkillForm = ({ onSuccess }: RequiredSkillFormProps) => {
  const [loading, setLoading] = useState(false);
  const [jobRoles, setJobRoles] = useState<JobRole[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [formData, setFormData] = useState({
    jobId: '',
    skillId: '',
    importance: 'Medium',
  });

  useEffect(() => {
    fetchJobRoles();
    fetchSkills();
  }, []);

  const fetchJobRoles = async () => {
    try {
      const response = await api.get('/job-role');
      setJobRoles(response.data);
    } catch (error) {
      toast.error('Failed to fetch job roles');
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
    
    if (!formData.jobId || !formData.skillId) {
      toast.error('Please select job role and skill');
      return;
    }

    setLoading(true);
    try {
      await api.post('/required-skill', {
        jobId: parseInt(formData.jobId),
        skillId: parseInt(formData.skillId),
        importance: formData.importance,
      });
      toast.success('Required skill added successfully!');
      setFormData({ jobId: '', skillId: '', importance: 'Medium' });
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add required skill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 shadow-smooth">
      <h2 className="text-2xl font-bold mb-6">Add Required Skill to Job Role</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Job Role</Label>
          <Select value={formData.jobId} onValueChange={(value) => setFormData({ ...formData, jobId: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select job role" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {jobRoles.map((job) => (
                <SelectItem key={job.jobId} value={job.jobId!.toString()}>
                  {job.jobTitle}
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
          <Label>Importance Level</Label>
          <Select value={formData.importance} onValueChange={(value) => setFormData({ ...formData, importance: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Critical">Critical</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Required Skill
        </Button>
      </form>
    </Card>
  );
};
