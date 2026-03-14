import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Tent } from 'lucide-react';
import { toast } from 'sonner';

const statuses = ['good', 'needs attention', 'critical'];
const focusLevels = ['high focus', 'maintain', 'low focus', 'not now'];

const statusColors = {
  good: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'needs attention': 'bg-amber-50 text-amber-700 border-amber-200',
  critical: 'bg-red-50 text-red-700 border-red-200',
};

const focusConfig = {
  'high focus': { label: 'High Focus', bg: 'bg-zinc-900', text: 'text-white', border: 'border-zinc-900' },
  'maintain': { label: 'Maintain', bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  'low focus': { label: 'Low Focus', bg: 'bg-zinc-100', text: 'text-zinc-500', border: 'border-zinc-200' },
  'not now': { label: 'Not Now', bg: 'bg-zinc-50', text: 'text-zinc-400', border: 'border-zinc-200 border-dashed' },
};

function LifeAreaForm({ area, onSave, onCancel }) {
  const [formData, setFormData] = useState(area || {
    name: '',
    status: 'good',
    focus_level: 'maintain',
    short_note: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('Name is required');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Life Area Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Family, Health, Career"
          data-testid="life-area-name-input"
        />
      </div>

      <div>
        <Label htmlFor="status">Status</Label>
        <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v })}>
          <SelectTrigger data-testid="life-area-status-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((status) => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="focus_level">Focus Level</Label>
        <Select value={formData.focus_level || 'maintain'} onValueChange={(v) => setFormData({ ...formData, focus_level: v })}>
          <SelectTrigger data-testid="life-area-focus-select">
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
        <Label htmlFor="short_note">Short Note</Label>
        <Textarea
          id="short_note"
          value={formData.short_note}
          onChange={(e) => setFormData({ ...formData, short_note: e.target.value })}
          placeholder="Brief description of current state..."
          rows={2}
          data-testid="life-area-note-input"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1" data-testid="life-area-save-btn">Save</Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} data-testid="life-area-cancel-btn">Cancel</Button>
        )}
      </div>
    </form>
  );
}

export default function LifeAreas() {
  const { lifeAreas, addLifeArea, updateLifeArea, deleteLifeArea, isLoaded } = useData();
  const [editingArea, setEditingArea] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  if (!isLoaded) {
    return <div className="animate-pulse text-zinc-400">Loading...</div>;
  }

  const handleAdd = (data) => {
    addLifeArea(data);
    setIsAddDialogOpen(false);
    toast.success('Life area added');
  };

  const handleUpdate = (data) => {
    updateLifeArea(editingArea.id, data);
    setEditingArea(null);
    toast.success('Life area updated');
  };

  const handleDelete = (id) => {
    deleteLifeArea(id);
    toast.success('Life area deleted');
  };

  // Group by status for better overview
  const groupedAreas = {
    critical: lifeAreas.filter(a => a.status === 'critical'),
    'needs attention': lifeAreas.filter(a => a.status === 'needs attention'),
    good: lifeAreas.filter(a => a.status === 'good'),
  };

  return (
    <div className="space-y-6" data-testid="life-areas-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Life Areas</h1>
          <p className="mt-1 text-zinc-500">Track the health of different areas in your life</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="add-life-area-btn">
              <Plus className="w-4 h-4 mr-2" strokeWidth={1.5} />
              Add Area
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Life Area</DialogTitle>
            </DialogHeader>
            <LifeAreaForm onSave={handleAdd} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Status summary */}
      <div className="flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
          <span className="text-zinc-600">Good: {groupedAreas.good.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500"></span>
          <span className="text-zinc-600">Needs Attention: {groupedAreas['needs attention'].length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="text-zinc-600">Critical: {groupedAreas.critical.length}</span>
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lifeAreas.map((area) => {
            const focus = focusConfig[area.focus_level] || focusConfig['maintain'];
            const isHighFocus = area.focus_level === 'high focus';
            const isNotNow = area.focus_level === 'not now';

            return (
              <motion.div
                key={area.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={isNotNow ? 'opacity-60' : ''}
              >
                {editingArea?.id === area.id ? (
                  <Card className="border border-zinc-200">
                    <CardContent className="pt-6">
                      <LifeAreaForm
                        area={editingArea}
                        onSave={handleUpdate}
                        onCancel={() => setEditingArea(null)}
                      />
                    </CardContent>
                  </Card>
                ) : (
                  <Card 
                    className={`border-2 shadow-sm hover:shadow-md transition-shadow ${isHighFocus ? 'border-zinc-900' : isNotNow ? 'border-dashed border-zinc-200' : focus.border}`}
                    data-testid={`life-area-card-${area.id}`}
                  >
                    {/* Focus Level Indicator */}
                    <div className={`px-4 py-1.5 border-b ${isHighFocus ? 'bg-zinc-900' : focus.bg} ${focus.border}`}>
                      <span className={`text-xs font-semibold ${focus.text}`}>{focus.label}</span>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded ${area.status === 'good' ? 'bg-emerald-100' : area.status === 'critical' ? 'bg-red-100' : 'bg-amber-100'}`}>
                            <Tent className={`w-4 h-4 ${area.status === 'good' ? 'text-emerald-600' : area.status === 'critical' ? 'text-red-600' : 'text-amber-600'}`} strokeWidth={1.5} />
                          </div>
                          <h3 className="font-medium text-zinc-900">{area.name}</h3>
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${statusColors[area.status]}`}>
                          {area.status}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-500 mt-2 line-clamp-2">{area.short_note || 'No notes'}</p>
                      <div className="flex gap-1 mt-3 pt-3 border-t border-zinc-100">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingArea(area)}
                          className="flex-1"
                          data-testid={`edit-life-area-${area.id}`}
                        >
                          <Pencil className="w-3 h-3 mr-1" strokeWidth={1.5} />
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(area.id)}
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          data-testid={`delete-life-area-${area.id}`}
                        >
                          <Trash2 className="w-3 h-3" strokeWidth={1.5} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            );
          })}
        </div>
      </AnimatePresence>

      {lifeAreas.length === 0 && (
        <Card className="border border-dashed border-zinc-300">
          <CardContent className="py-12 text-center">
            <Tent className="w-12 h-12 mx-auto text-zinc-300" strokeWidth={1} />
            <p className="mt-4 text-zinc-500">No life areas defined. Add your first area to track.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
