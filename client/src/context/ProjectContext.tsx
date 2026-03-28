import React, { createContext, useContext, useState, useEffect } from 'react';
import { DataService } from '../services/dataService';

interface ProjectContextType {
  activeProjectId: string | null;
  activeProject: any | null;
  projects: any[];
  switchProject: (projectId: string) => void;
  refreshProjects: () => Promise<void>;
  loading: boolean;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(localStorage.getItem('activeProjectId'));
  const [loading, setLoading] = useState(true);

  const refreshProjects = async () => {
    try {
      const { data } = await DataService.getProjects();
      setProjects(data);
      if (data.length > 0) {
        const savedId = localStorage.getItem('activeProjectId');
        const exists = data.find((p: any) => p._id === savedId);
        if (!exists) {
          const defaultId = data[0]._id;
          setActiveProjectId(defaultId);
          localStorage.setItem('activeProjectId', defaultId);
        }
      } else {
        setActiveProjectId(null);
        localStorage.removeItem('activeProjectId');
      }
    } catch (err) {
      console.error('Failed to fetch projects in context:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProjects();
    
    // Listen for manual updates (e.g. specialized creation events)
    const handleUpdate = () => refreshProjects();
    window.addEventListener('projectsUpdated', handleUpdate);
    return () => window.removeEventListener('projectsUpdated', handleUpdate);
  }, []);

  const switchProject = (projectId: string) => {
    setActiveProjectId(projectId);
    localStorage.setItem('activeProjectId', projectId);
  };

  const activeProject = projects.find(p => p._id === activeProjectId) || null;

  return (
    <ProjectContext.Provider value={{ 
      activeProjectId, 
      activeProject, 
      projects, 
      switchProject, 
      refreshProjects,
      loading 
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};
