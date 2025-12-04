import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Loader2 } from 'lucide-react';

interface JobRoleFormProps {
  onSuccess?: () => void;
}

export const JobRoleForm = ({ onSuccess }: JobRoleFormProps) => {
  const [loading, setLoading] = useState(false);
  const [jobTitle, setJobTitle] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!jobTitle.trim()) {
      toast.error('Please enter a job title');
      return;
    }

    setLoading(true);
    try {
      await api.post('/job-role', { jobTitle });
      toast.success('Job role added successfully!');
      setJobTitle('');
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add job role');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 shadow-smooth">
      <h2 className="text-2xl font-bold mb-6">Add New Job Role</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="jobTitle">Job Title</Label>
          <Input
            id="jobTitle"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Senior Developer, Data Analyst, etc."
            required
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Job Role
        </Button>
      </form>
    </Card>
  );
};
