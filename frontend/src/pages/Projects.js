import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Folder } from 'lucide-react';
import { toast } from 'sonner';

const categories = ['business', 'personal', 'home', 'health'];
const energyLevels = ['low', 'medium', 'high'];
const statuses = ['active', 'paused', 'completed'];

const categoryColors = {
  business: 'bg-blue-50 text-blue-700 border-blue-200',
  personal: 'bg-purple-50 text-purple-700 border-purple-200',
  home: 'bg-orange-50 text-orange-700 border-orange-200',
  health: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const statusColors = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  paused: 'bg-amber-50 text-amber-700 border-amber-200',
  completed: 'bg-zinc-100 text-zinc-600 border-zinc-200',
};

const energyColors = {
  low: 'bg-green-50 text-green-700',
  medium: 'bg-yellow-50 text-yellow-700',
  high: 'bg-red-50 text-red-700',
};

function ProjectForm({ project, onSave, onCancel }) {
  const [formData, setFormData] = useState(project || {
    project_name: '',
    category: 'business',
    importance: 3,
    energy_required: 'medium',
    status: 'active',
    next_step: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.project_name.trim()) {
      toast.error('Project name is required');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="project_name">Project Name</Label>
        <Input
          id="project_name"
          value={formData.project_name}
          onChange={(e) => setFormData({ ...formData, project_name: e.target.value })}
          placeholder="Enter project name"
          data-testid="project-name-input"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="category">Category</Label>
          <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
            <SelectTrigger data-testid="project-category-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v })}>
            <SelectTrigger data-testid="project-status-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="importance">Importance (1-5)</Label>
          <Select value={String(formData.importance)} onValueChange={(v) => setFormData({ ...formData, importance: parseInt(v) })}>
            <SelectTrigger data-testid="project-importance-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((num) => (
                <SelectItem key={num} value={String(num)}>{num}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="energy_required">Energy Required</Label>
          <Select value={formData.energy_required} onValueChange={(v) => setFormData({ ...formData, energy_required: v })}>
            <SelectTrigger data-testid="project-energy-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {energyLevels.map((energy) => (
                <SelectItem key={energy} value={energy}>{energy}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="next_step">Next Step</Label>
        <Input
          id="next_step"
          value={formData.next_step}
          onChange={(e) => setFormData({ ...formData, next_step: e.target.value })}
          placeholder="What's the next action?"
          data-testid="project-next-step-input"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1" data-testid="project-save-btn">Save</Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} data-testid="project-cancel-btn">Cancel</Button>
        )}
      </div>
    </form>
  );
}

export default function Projects() {
  const { projects, addProject, updateProject, deleteProject, isLoaded } = useData();
  const [editingProject, setEditingProject] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  if (!isLoaded) {
    return <div className="animate-pulse text-zinc-400">Loading...</div>;
  }

  const handleAdd = (data) => {
    addProject(data);
    setIsAddDialogOpen(false);
    toast.success('Project added');
  };

  const handleUpdate = (data) => {
    updateProject(editingProject.id, data);
    setEditingProject(null);
    toast.success('Project updated');
  };

  const handleDelete = (id) => {
    deleteProject(id);
    toast.success('Project deleted');
  };

  return (
    <div className="space-y-6" data-testid="projects-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Projects</h1>
          <p className="mt-1 text-zinc-500">Manage your active projects and initiatives</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="add-project-btn">
              <Plus className="w-4 h-4 mr-2" strokeWidth={1.5} />
              Add Project
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Project</DialogTitle>
            </DialogHeader>
            <ProjectForm onSave={handleAdd} />
          </DialogContent>
        </Dialog>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="grid gap-4">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              {editingProject?.id === project.id ? (
                <Card className="border border-zinc-200">
                  <CardContent className="pt-6">
                    <ProjectForm
                      project={editingProject}
                      onSave={handleUpdate}
                      onCancel={() => setEditingProject(null)}
                    />
                  </CardContent>
                </Card>
              ) : (
                <Card className="border border-zinc-200/60 shadow-sm hover:shadow-md transition-shadow" data-testid={`project-card-${project.id}`}>
                  <CardContent className="p-4 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="p-2 bg-zinc-100 rounded-lg">
                          <Folder className="w-5 h-5 text-zinc-600" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-medium text-zinc-900">{project.project_name}</h3>
                            <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${categoryColors[project.category]}`}>
                              {project.category}
                            </span>
                            <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${statusColors[project.status]}`}>
                              {project.status}
                            </span>
                          </div>
                          <p className="text-sm text-zinc-500 mt-1">{project.next_step || 'No next step defined'}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-zinc-400">
                            <span>Importance: {project.importance}/5</span>
                            <span className={`px-1.5 py-0.5 rounded ${energyColors[project.energy_required]}`}>
                              {project.energy_required} energy
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingProject(project)}
                          data-testid={`edit-project-${project.id}`}
                        >
                          <Pencil className="w-4 h-4" strokeWidth={1.5} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(project.id)}
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          data-testid={`delete-project-${project.id}`}
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          ))}
        </div>
      </AnimatePresence>

      {projects.length === 0 && (
        <Card className="border border-dashed border-zinc-300">
          <CardContent className="py-12 text-center">
            <Folder className="w-12 h-12 mx-auto text-zinc-300" strokeWidth={1} />
            <p className="mt-4 text-zinc-500">No projects yet. Add your first project to get started.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
