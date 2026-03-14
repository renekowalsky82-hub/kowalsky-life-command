import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Folder, TrendingUp, Clock, Pause, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { format, formatDistanceToNow } from 'date-fns';

const categories = ['business', 'personal', 'home', 'health'];
const energyLevels = ['low', 'medium', 'high'];
const statuses = ['active', 'paused', 'completed'];
const progressStatuses = ['on track', 'slow', 'blocked'];
const focusLevels = ['high focus', 'maintain', 'low focus', 'not now'];

const categoryColors = {
  business: 'bg-blue-50 text-blue-700',
  personal: 'bg-purple-50 text-purple-700',
  home: 'bg-orange-50 text-orange-700',
  health: 'bg-emerald-50 text-emerald-700',
};

const focusConfig = {
  'high focus': { label: 'High Focus', bg: 'bg-zinc-900', text: 'text-white', border: 'border-zinc-900' },
  'maintain': { label: 'Maintain', bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  'low focus': { label: 'Low Focus', bg: 'bg-zinc-100', text: 'text-zinc-500', border: 'border-zinc-200' },
  'not now': { label: 'Not Now', bg: 'bg-zinc-50', text: 'text-zinc-400', border: 'border-zinc-200 border-dashed' },
};

const progressConfig = {
  'on track': { icon: TrendingUp, label: 'On Track', color: 'text-white', bg: 'bg-emerald-500', borderColor: 'border-emerald-400' },
  'slow': { icon: Clock, label: 'Slow', color: 'text-white', bg: 'bg-amber-500', borderColor: 'border-amber-400' },
  'blocked': { icon: Pause, label: 'Blocked', color: 'text-white', bg: 'bg-red-500', borderColor: 'border-red-400' },
};

function ImportanceIndicator({ importance }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((level) => (
        <div
          key={level}
          className={`w-2 h-2 rounded-full transition-colors ${
            level <= importance ? 'bg-zinc-800' : 'bg-zinc-200'
          }`}
        />
      ))}
    </div>
  );
}

function ProjectForm({ project, onSave, onCancel }) {
  const [formData, setFormData] = useState(project || {
    project_name: '',
    category: 'business',
    importance: 3,
    energy_required: 'medium',
    status: 'active',
    progress_status: 'on track',
    focus_level: 'maintain',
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
        <Label htmlFor="progress_status">Progress Status</Label>
        <Select value={formData.progress_status || 'on track'} onValueChange={(v) => setFormData({ ...formData, progress_status: v })}>
          <SelectTrigger data-testid="project-progress-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {progressStatuses.map((ps) => (
              <SelectItem key={ps} value={ps}>{ps}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="focus_level">Focus Level</Label>
        <Select value={formData.focus_level || 'maintain'} onValueChange={(v) => setFormData({ ...formData, focus_level: v })}>
          <SelectTrigger data-testid="project-focus-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {focusLevels.map((fl) => (
              <SelectItem key={fl} value={fl}>{focusConfig[fl].label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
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
  const [filterStatus, setFilterStatus] = useState('all');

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

  // Sort by importance (highest first), then filter
  const filteredProjects = [...projects]
    .sort((a, b) => b.importance - a.importance)
    .filter(p => filterStatus === 'all' || p.status === filterStatus);

  const formatLastUpdated = (dateString) => {
    if (!dateString) return 'Never';
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return 'Unknown';
    }
  };

  return (
    <div className="space-y-8" data-testid="projects-page">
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
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Project</DialogTitle>
            </DialogHeader>
            <ProjectForm onSave={handleAdd} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-zinc-500">Filter:</span>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-36" data-testid="projects-filter-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {statuses.map((status) => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-zinc-400 ml-2">
          Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const progress = progressConfig[project.progress_status] || progressConfig['on track'];
            const focus = focusConfig[project.focus_level] || focusConfig['maintain'];
            const ProgressIcon = progress.icon;
            const isHighFocus = project.focus_level === 'high focus';
            const isNotNow = project.focus_level === 'not now';

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={isNotNow ? 'opacity-60' : ''}
              >
                {editingProject?.id === project.id ? (
                  <Card className="border border-zinc-300">
                    <CardContent className="pt-6">
                      <ProjectForm
                        project={editingProject}
                        onSave={handleUpdate}
                        onCancel={() => setEditingProject(null)}
                      />
                    </CardContent>
                  </Card>
                ) : (
                  <Card 
                    className={`border-2 shadow-sm hover:shadow-md transition-all ${isHighFocus ? 'border-zinc-900' : isNotNow ? 'border-dashed border-zinc-200' : focus.border}`}
                    data-testid={`project-card-${project.id}`}
                  >
                    {/* Focus Level Indicator */}
                    <div className={`px-5 py-2 border-b ${isHighFocus ? 'bg-zinc-900' : focus.bg} ${focus.border}`}>
                      <span className={`text-xs font-semibold ${focus.text}`}>{focus.label}</span>
                    </div>
                    <CardContent className="p-5">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2.5 rounded-xl ${progress.bg}`}>
                            <ProgressIcon className={`w-5 h-5 ${progress.color}`} strokeWidth={2} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-zinc-900 text-lg">{project.project_name}</h3>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${categoryColors[project.category]}`}>
                                {project.category}
                              </span>
                              <span className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded ${progress.bg} ${progress.color}`}>
                                {progress.label}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingProject(project)}
                            className="h-8 w-8 p-0"
                            data-testid={`edit-project-${project.id}`}
                          >
                            <Pencil className="w-4 h-4" strokeWidth={1.5} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(project.id)}
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                            data-testid={`delete-project-${project.id}`}
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </Button>
                        </div>
                      </div>

                      {/* Stats Row */}
                      <div className="flex items-center gap-4 mb-4 text-sm">
                        <div className="flex items-center gap-1.5">
                          <span className="text-zinc-500">Importance:</span>
                          <ImportanceIndicator importance={project.importance} />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-zinc-500">Energy:</span>
                          <span className="font-medium text-zinc-700">{project.energy_required}</span>
                        </div>
                      </div>

                      {/* Next Step */}
                      {project.next_step && (
                        <div className="bg-zinc-50 rounded-lg p-3 mb-3">
                          <div className="flex items-center gap-2 text-sm">
                            <ChevronRight className="w-4 h-4 text-zinc-400" />
                            <span className="text-zinc-700">{project.next_step}</span>
                          </div>
                        </div>
                      )}

                      {/* Last Updated */}
                      <div className="text-xs text-zinc-400 font-mono">
                        Updated {formatLastUpdated(project.last_updated)}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            );
          })}
        </div>
      </AnimatePresence>

      {filteredProjects.length === 0 && (
        <Card className="border border-dashed border-zinc-300">
          <CardContent className="py-12 text-center">
            <Folder className="w-12 h-12 mx-auto text-zinc-300" strokeWidth={1} />
            <p className="mt-4 text-zinc-500">
              {filterStatus === 'all' 
                ? 'No projects yet. Add your first project to get started.'
                : `No ${filterStatus} projects found.`}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
