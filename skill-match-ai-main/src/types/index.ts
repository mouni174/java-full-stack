export interface Employee {
  empId?: number;
  name: string;
  department: string;
  experience: number;
}

export interface Skill {
  skillId?: number;
  skillName: string;
}

export interface EmployeeSkill {
  id?: number;
  empId: number;
  skillId: number;
  proficiency: string;
}

export interface JobRole {
  jobId?: number;
  jobTitle: string;
}

export interface RequiredSkill {
  id?: number;
  jobId: number;
  skillId: number;
  importance: string;
}

export interface SkillGapRequest {
  employeeSkills: string[];
  jobRequiredSkills: string[];
}

export interface SkillGapResponse {
  missingSkills: string[];
  recommendations: string;
  trainingPlan: string;
}

export interface DashboardMetrics {
  totalEmployees: number;
  totalSkills: number;
  topMissingSkills: string[];
}
