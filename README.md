# SkillGap Analyzer - Frontend Setup Guide

## Overview
AI-Powered Employee Skill Gap Analyzer built with React, TypeScript, and Tailwind CSS. This frontend connects to a Java Spring Boot backend API running at `http://localhost:8080`.

## Features
- 📊 **Dashboard**: View metrics and overview of employees, skills, and job roles
- 👥 **Employee Management**: Add employees and assign skills with proficiency levels
- 🎯 **Skills Management**: Create and manage skill inventory
- 💼 **Job Roles**: Define job positions and their required skills
- 🤖 **AI Analysis**: Compare employee skills vs job requirements and get AI-powered recommendations
- 📈 **Training Plans**: Receive personalized training plans based on skill gaps

## Tech Stack
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Query (TanStack Query)
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Build Tool**: Vite

## Prerequisites
- Node.js 18+ and npm
- Java Spring Boot backend running on `http://localhost:8080`
- Backend must have CORS enabled (see CORS section below)

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd skillgap-analyzer-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure API endpoint
The API URL is configured in `src/lib/api.ts`. By default, it points to:
```
http://localhost:8080/api
```

To use a different URL, create a `.env` file:
```bash
cp .env.example .env
```

Then edit `.env`:
```env
VITE_API_URL=http://your-backend-url:port/api

Starting backend + frontend together
---------------------------------
You can start both the backend and the frontend with a single command.

Windows (PowerShell):

```powershell
# From the frontend project root
npm run dev:all

# If your backend is in a different folder or you need to pick a type:
npm run dev:all -- -BackendPath "C:\path\to\backend" -BackendType maven
```

macOS / Linux:

```bash
# From the frontend project root
npm run dev:all:unix

# With custom backend path or type:
npm run dev:all:unix -- --backend-path /path/to/backend --backend-type gradle
```

The scripts will:
- Start the backend in a new terminal (Maven/Gradle/jar detection supported)
- Start the frontend (`npm run dev`) in the current terminal so you can see Vite logs

If you need the script to pass environment variables to the backend, modify `scripts/start-dev.ps1` or `scripts/start-dev.sh` accordingly.
```

### 4. Start development server
```bash
npm run dev
```

The app will be available at `http://localhost:8080` (Vite default) or the port shown in your terminal.

## Backend API Requirements

### Expected Endpoints
Your Spring Boot backend should implement these endpoints:

#### Employees
- `GET /api/employee` - List all employees
- `POST /api/employee` - Create employee
  ```json
  { "name": "John Doe", "department": "Engineering", "experience": 5 }
  ```
- `GET /api/employee/{id}/skills` - Get employee's skills (optional endpoint)

#### Skills
- `GET /api/skill` - List all skills
- `POST /api/skill` - Create skill
  ```json
  { "skillName": "Java" }
  ```

#### Employee Skills
- `GET /api/employee-skill` - List all employee-skill mappings
- `POST /api/employee-skill` - Assign skill to employee
  ```json
  { "empId": 1, "skillId": 2, "proficiency": "Intermediate" }
  ```

#### Job Roles
- `GET /api/job-role` - List all job roles
- `POST /api/job-role` - Create job role
  ```json
  { "jobTitle": "Senior Developer" }
  ```

#### Required Skills
- `GET /api/required-skill` - List all required skills
- `POST /api/required-skill` - Add required skill to job
  ```json
  { "jobId": 1, "skillId": 2, "importance": "High" }
  ```

#### AI Skill Gap Analysis
- `POST /api/ai/skill-gap` - Analyze skill gap
  ```json
  {
    "employeeSkills": ["Java", "SQL", "Git"],
    "jobRequiredSkills": ["Java", "Spring Boot", "SQL", "Microservices"]
  }
  ```
  
  Expected Response:
  ```json
  {
    "missingSkills": ["Spring Boot", "Microservices"],
    "recommendations": "Focus on learning Spring Boot and Microservices...",
    "trainingPlan": "Week 1: Spring Boot basics, Week 2: Advanced topics..."
  }
  ```

### CORS Configuration
Add this to your Spring Boot application:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:8080", "http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

Or use `@CrossOrigin` annotation on controllers:
```java
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class EmployeeController {
    // ... controller methods
}
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure
```
src/
├── components/         # Reusable UI components
│   ├── ui/            # shadcn/ui components
│   ├── Navbar.tsx     # Navigation bar
│   ├── MetricCard.tsx # Dashboard metric cards
│   ├── DataTable.tsx  # Reusable table component
│   └── *Form.tsx      # Form components for entities
├── pages/             # Page components
│   ├── Dashboard.tsx
│   ├── EmployeesPage.tsx
│   ├── SkillsPage.tsx
│   ├── JobRolesPage.tsx
│   ├── SkillGapAnalysis.tsx
│   └── AnalysisResult.tsx
├── lib/
│   ├── api.ts         # Axios configuration
│   └── utils.ts       # Utility functions
├── types/
│   └── index.ts       # TypeScript type definitions
├── App.tsx            # Main app component with routing
└── main.tsx           # Entry point
```

## Usage Guide

### 1. Add Employees
Navigate to **Employees** page and fill in:
- Name
- Department
- Years of experience

### 2. Create Skills
Go to **Skills** page and add skills like:
- Java, Python, React
- SQL, MongoDB
- Docker, Kubernetes

### 3. Assign Skills to Employees
On **Employees** page, use the "Assign Skill" form to:
- Select employee
- Select skill
- Choose proficiency level (Beginner/Intermediate/Advanced/Expert)

### 4. Define Job Roles
Navigate to **Job Roles** page and:
- Create job titles (e.g., "Senior Developer")
- Add required skills for each role
- Set importance level (Low/Medium/High/Critical)

### 5. Run AI Analysis
Go to **Analysis** page:
- Select an employee
- Select a target job role
- Click "Analyze Skill Gap"
- View missing skills, recommendations, and training plan
- Save results for future reference

## Troubleshooting

### API Connection Issues
**Problem**: "Network Error" or "Failed to fetch"
**Solution**: 
1. Verify backend is running: `curl http://localhost:8080/api/employee`
2. Check CORS is enabled on backend
3. Verify API URL in `.env` or `src/lib/api.ts`

### Empty Dropdowns
**Problem**: No options in employee/skill/job role dropdowns
**Solution**:
1. Check browser console for API errors
2. Verify data exists in backend database
3. Test endpoints directly with curl or Postman

### Build Errors
**Problem**: TypeScript compilation errors
**Solution**:
```bash
npm run lint
npm run build
```

## Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Static Hosting
The built files can be deployed to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages
- Any static hosting service

### Environment Variables for Production
Update API URL for production:
```env
VITE_API_URL=https://your-production-api.com/api
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License
MIT License - feel free to use this project for learning or commercial purposes.

## Support
For issues or questions:
- Check backend API is running
- Verify CORS configuration
- Check browser console for errors
- Review API endpoint responses
