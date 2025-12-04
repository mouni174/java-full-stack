import { useLocation, useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SkillGapResponse } from '@/types';
import { ArrowLeft, CheckCircle2, XCircle, BookOpen, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function AnalysisResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, employee, jobRole } = location.state as { result: SkillGapResponse; employee: string; jobRole: string } || {};

  if (!result) {
    navigate('/analysis');
    return null;
  }

  const handleSaveResult = () => {
    // In a real app, this would save to a database
    const savedResults = JSON.parse(localStorage.getItem('analysisResults') || '[]');
    savedResults.push({
      date: new Date().toISOString(),
      employee,
      jobRole,
      ...result,
    });
    localStorage.setItem('analysisResults', JSON.stringify(savedResults));
    toast.success('Analysis result saved successfully!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={() => navigate('/analysis')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-4xl font-bold">Analysis Results</h1>
          <p className="text-muted-foreground">AI-powered skill gap analysis complete</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 shadow-smooth">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Skills Match</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            The employee has the foundational skills for this role
          </p>
          <div className="p-4 bg-primary/5 rounded-lg">
            <p className="text-sm">
              Continue to develop expertise in existing skills while addressing the gaps identified below.
            </p>
          </div>
        </Card>

        <Card className="p-6 shadow-smooth border-destructive/20">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-destructive/10 rounded-lg">
              <XCircle className="w-6 h-6 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold">Missing Skills</h2>
          </div>
          {result.missingSkills.length === 0 ? (
            <p className="text-muted-foreground">No skill gaps identified! Perfect match!</p>
          ) : (
            <div className="space-y-2">
              {result.missingSkills.map((skill, index) => (
                <div
                  key={index}
                  className="px-3 py-2 bg-destructive/5 rounded-lg border border-destructive/20 text-destructive"
                >
                  {skill}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="p-6 shadow-smooth gradient-card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-accent/10 rounded-lg">
            <BookOpen className="w-6 h-6 text-accent" />
          </div>
          <h2 className="text-2xl font-bold">AI Recommendations</h2>
        </div>
        <div className="prose max-w-none">
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">
            {result.recommendations}
          </p>
        </div>
      </Card>

      <Card className="p-6 shadow-smooth bg-secondary/5">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-secondary/10 rounded-lg">
            <BookOpen className="w-6 h-6 text-secondary" />
          </div>
          <h2 className="text-2xl font-bold">Training Plan</h2>
        </div>
        <div className="prose max-w-none">
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">
            {result.trainingPlan}
          </p>
        </div>
      </Card>

      <div className="flex justify-end space-x-4">
        <Button onClick={handleSaveResult} className="gradient-primary text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Result
        </Button>
        <Button variant="outline" onClick={() => navigate('/analysis')}>
          New Analysis
        </Button>
      </div>
    </div>
  );
}
