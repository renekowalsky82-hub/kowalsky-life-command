import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, PauseCircle } from 'lucide-react';
import { toast } from 'sonner';

function NotNowForm({ item, onSave, onCancel }) {
  const [formData, setFormData] = useState(item || {
    name: '',
    note: '',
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
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Project or idea name"
          data-testid="not-now-name-input"
        />
      </div>

      <div>
        <Label htmlFor="note">Note (optional)</Label>
        <Textarea
          id="note"
          value={formData.note}
          onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          placeholder="Why is this on hold? When to revisit?"
          rows={3}
          data-testid="not-now-note-input"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1" data-testid="not-now-save-btn">Save</Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} data-testid="not-now-cancel-btn">Cancel</Button>
        )}
      </div>
    </form>
  );
}

export default function NotNow() {
  const { notNowItems, addNotNowItem, updateNotNowItem, deleteNotNowItem, isLoaded } = useData();
  const [editingItem, setEditingItem] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  if (!isLoaded) {
    return <div className="animate-pulse text-zinc-400">Loading...</div>;
  }

  const handleAdd = (data) => {
    addNotNowItem(data);
    setIsAddDialogOpen(false);
    toast.success('Added to Not Now list');
  };

  const handleUpdate = (data) => {
    updateNotNowItem(editingItem.id, data);
    setEditingItem(null);
    toast.success('Item updated');
  };

  const handleDelete = (id) => {
    deleteNotNowItem(id);
    toast.success('Item removed');
  };

  return (
    <div className="space-y-8" data-testid="not-now-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Not Now</h1>
          <p className="mt-2 text-zinc-500">Projects and ideas intentionally on hold</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="add-not-now-btn">
              <Plus className="w-4 h-4 mr-2" strokeWidth={1.5} />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add to Not Now</DialogTitle>
            </DialogHeader>
            <NotNowForm onSave={handleAdd} />
          </DialogContent>
        </Dialog>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="space-y-3">
          {notNowItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              {editingItem?.id === item.id ? (
                <Card className="border border-zinc-300">
                  <CardContent className="pt-6">
                    <NotNowForm
                      item={editingItem}
                      onSave={handleUpdate}
                      onCancel={() => setEditingItem(null)}
                    />
                  </CardContent>
                </Card>
              ) : (
                <Card className="border border-zinc-200 bg-zinc-50/50" data-testid={`not-now-card-${item.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="p-2 bg-zinc-200 rounded-lg">
                          <PauseCircle className="w-4 h-4 text-zinc-500" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-zinc-700">{item.name}</h3>
                          {item.note && (
                            <p className="text-sm text-zinc-500 mt-1">{item.note}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingItem(item)}
                          className="h-8 w-8 p-0"
                          data-testid={`edit-not-now-${item.id}`}
                        >
                          <Pencil className="w-4 h-4" strokeWidth={1.5} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                          className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                          data-testid={`delete-not-now-${item.id}`}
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

      {notNowItems.length === 0 && (
        <Card className="border border-dashed border-zinc-300 bg-zinc-50/50">
          <CardContent className="py-16 text-center">
            <PauseCircle className="w-12 h-12 mx-auto text-zinc-300" strokeWidth={1} />
            <p className="mt-4 text-zinc-500">Nothing here yet.</p>
            <p className="text-sm text-zinc-400 mt-1">Add projects or ideas you want to intentionally pause.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
