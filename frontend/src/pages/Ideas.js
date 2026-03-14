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
import { Plus, Pencil, Trash2, Lightbulb } from 'lucide-react';
import { toast } from 'sonner';

const categories = ['business', 'personal', 'home', 'health', 'creative', 'other'];

const categoryColors = {
  business: 'bg-blue-50 text-blue-700 border-blue-200',
  personal: 'bg-purple-50 text-purple-700 border-purple-200',
  home: 'bg-orange-50 text-orange-700 border-orange-200',
  health: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  creative: 'bg-pink-50 text-pink-700 border-pink-200',
  other: 'bg-zinc-100 text-zinc-600 border-zinc-200',
};

function IdeaForm({ idea, onSave, onCancel }) {
  const [formData, setFormData] = useState(idea || {
    idea: '',
    category: 'other',
    note: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.idea.trim()) {
      toast.error('Idea is required');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="idea">Idea</Label>
        <Input
          id="idea"
          value={formData.idea}
          onChange={(e) => setFormData({ ...formData, idea: e.target.value })}
          placeholder="What's your idea?"
          data-testid="idea-input"
        />
      </div>

      <div>
        <Label htmlFor="category">Category</Label>
        <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
          <SelectTrigger data-testid="idea-category-select">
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
        <Label htmlFor="note">Note</Label>
        <Textarea
          id="note"
          value={formData.note}
          onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          placeholder="Additional details or context..."
          rows={3}
          data-testid="idea-note-input"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1" data-testid="idea-save-btn">Save</Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} data-testid="idea-cancel-btn">Cancel</Button>
        )}
      </div>
    </form>
  );
}

export default function Ideas() {
  const { ideas, addIdea, updateIdea, deleteIdea, isLoaded } = useData();
  const [editingIdea, setEditingIdea] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');

  if (!isLoaded) {
    return <div className="animate-pulse text-zinc-400">Loading...</div>;
  }

  const handleAdd = (data) => {
    addIdea(data);
    setIsAddDialogOpen(false);
    toast.success('Idea captured!');
  };

  const handleUpdate = (data) => {
    updateIdea(editingIdea.id, data);
    setEditingIdea(null);
    toast.success('Idea updated');
  };

  const handleDelete = (id) => {
    deleteIdea(id);
    toast.success('Idea deleted');
  };

  const filteredIdeas = filterCategory === 'all' 
    ? ideas 
    : ideas.filter(i => i.category === filterCategory);

  return (
    <div className="space-y-6" data-testid="ideas-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Ideas</h1>
          <p className="mt-1 text-zinc-500">Capture and organize your ideas</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="add-idea-btn">
              <Plus className="w-4 h-4 mr-2" strokeWidth={1.5} />
              Add Idea
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Capture New Idea</DialogTitle>
            </DialogHeader>
            <IdeaForm onSave={handleAdd} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-zinc-500">Filter:</span>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-40" data-testid="ideas-filter-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredIdeas.map((idea) => (
            <motion.div
              key={idea.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              {editingIdea?.id === idea.id ? (
                <Card className="border border-zinc-200">
                  <CardContent className="pt-6">
                    <IdeaForm
                      idea={editingIdea}
                      onSave={handleUpdate}
                      onCancel={() => setEditingIdea(null)}
                    />
                  </CardContent>
                </Card>
              ) : (
                <Card className="border border-zinc-200/60 shadow-sm hover:shadow-md transition-shadow" data-testid={`idea-card-${idea.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 flex-1">
                        <div className="p-1.5 bg-amber-100 rounded">
                          <Lightbulb className="w-4 h-4 text-amber-600" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-zinc-900">{idea.idea}</h3>
                          {idea.note && (
                            <p className="text-sm text-zinc-500 mt-1 line-clamp-2">{idea.note}</p>
                          )}
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border flex-shrink-0 ${categoryColors[idea.category]}`}>
                        {idea.category}
                      </span>
                    </div>
                    <div className="flex gap-1 mt-3 pt-3 border-t border-zinc-100">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingIdea(idea)}
                        className="flex-1"
                        data-testid={`edit-idea-${idea.id}`}
                      >
                        <Pencil className="w-3 h-3 mr-1" strokeWidth={1.5} />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(idea.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        data-testid={`delete-idea-${idea.id}`}
                      >
                        <Trash2 className="w-3 h-3" strokeWidth={1.5} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          ))}
        </div>
      </AnimatePresence>

      {filteredIdeas.length === 0 && (
        <Card className="border border-dashed border-zinc-300">
          <CardContent className="py-12 text-center">
            <Lightbulb className="w-12 h-12 mx-auto text-zinc-300" strokeWidth={1} />
            <p className="mt-4 text-zinc-500">
              {filterCategory === 'all' 
                ? 'No ideas captured yet. Add your first idea!'
                : `No ideas in the "${filterCategory}" category.`}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
