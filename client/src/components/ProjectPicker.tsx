import React, { useState } from 'react';
import { ChevronDown, Globe, Plus, Check, Monitor } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import CreateProjectModal from './CreateProjectModal';

const ProjectPicker: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { projects, activeProject, switchProject, refreshProjects } = useProject();

  const handleSelect = (project: any) => {
    switchProject(project._id);
    setIsOpen(false);
  };

  const handleCreateSuccess = () => {
    setIsModalOpen(false);
    refreshProjects();
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center gap-3 px-4 py-3 bg-muted/20 border transition-all group rounded-xl ${
          isOpen ? 'border-accent bg-muted/40 shadow-sm' : 'border-border hover:bg-muted/40 hover:border-border/60'
        }`}
      >
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
           isOpen ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-accent/10 text-accent border border-accent/20'
        }`}>
          <Globe size={18} />
        </div>
        <div className="flex-1 text-left min-w-0">
          <p className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest leading-none mb-1">Active Infrastructure</p>
          <p className="text-sm font-bold truncate text-foreground/90">{activeProject?.name || 'Select Workspace'}</p>
        </div>
        <ChevronDown size={14} className={`text-muted-foreground/30 transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-card border border-border rounded-2xl shadow-2xl z-[100] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2 max-h-[280px] overflow-y-auto custom-scrollbar">
            <div className="px-3 py-2 border-b border-border/10 mb-2">
               <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/30">Available Nodes</p>
            </div>
            {projects.map((p) => (
              <button
                key={p._id}
                onClick={() => handleSelect(p)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all group mb-1 ${
                   activeProject?._id === p._id ? 'bg-accent/5' : 'hover:bg-muted/60'
                }`}
              >
                <div className={`w-2 h-2 rounded-full transition-all ${activeProject?._id === p._id ? 'bg-accent shadow-sm shadow-accent/50 scale-110' : 'bg-muted-foreground/20'}`}></div>
                <div className="flex-1 text-left min-w-0">
                  <p className={`text-sm font-bold tracking-tight ${activeProject?._id === p._id ? 'text-foreground' : 'text-muted-foreground/70 group-hover:text-foreground'}`}>
                    {p.name}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                     <Monitor size={10} className="text-muted-foreground/20" />
                     <p className="text-[10px] font-medium text-muted-foreground/40 truncate tracking-tight">{p.websiteUrl}</p>
                  </div>
                </div>
                {activeProject?._id === p._id && (
                   <div className="w-6 h-6 rounded-lg bg-accent text-white flex items-center justify-center shadow-md shadow-accent/20">
                      <Check size={14} />
                   </div>
                )}
              </button>
            ))}
          </div>
          <button 
            onClick={() => {
              setIsOpen(false);
              setIsModalOpen(true);
            }}
            className="w-full p-4 bg-muted/10 border-t border-border flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-widest text-accent hover:bg-accent hover:text-white transition-all group"
          >
            <Plus size={14} className="group-hover:rotate-90 transition-transform" /> Initialize New Site
          </button>
        </div>
      )}

      {isModalOpen && (
        <CreateProjectModal 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={handleCreateSuccess} 
        />
      )}
    </div>
  );
};

export default ProjectPicker;
