import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Skill } from '@/types';
import { Loader2 } from 'lucide-react';

interface SkillFormProps {
  onSuccess?: () => void;
}

export const SkillForm = ({ onSuccess }: SkillFormProps) => {
  const [loading, setLoading] = useState(false);
  const [skillName, setSkillName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!skillName.trim()) {
      toast.error('Please enter a skill name');
      return;
    }

    setLoading(true);
    try {
      await api.post('/skill', { skillName });
      toast.success('Skill added successfully!');
      setSkillName('');
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add skill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 shadow-smooth">
      <h2 className="text-2xl font-bold mb-6">Add New Skill</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="skillName">Skill Name</Label>
          <Input
            id="skillName"
            value={skillName}
            onChange={(e) => setSkillName(e.target.value)}
            placeholder="Java, Python, React, etc."
            required
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Skill
        </Button>
      </form>
    </Card>
  );
};
