import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function WeeklyReview() {
  const { weeklyReviews, addWeeklyReview, isLoaded } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [expandedReview, setExpandedReview] = useState(null);
  const [formData, setFormData] = useState({
    wentWell: '',
    blocking: '',
    stopDoing: '',
    priorities: ['', '', ''],
  });

  if (!isLoaded) {
    return <div className="animate-pulse text-zinc-400">Loading...</div>;
  }

  const handlePriorityChange = (index, value) => {
    const newPriorities = [...formData.priorities];
    newPriorities[index] = value;
    setFormData({ ...formData, priorities: newPriorities });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const filledPriorities = formData.priorities.filter(p => p.trim());
    if (filledPriorities.length === 0) {
      toast.error('Please add at least one priority for next week');
      return;
    }

    addWeeklyReview({
      wentWell: formData.wentWell,
      blocking: formData.blocking,
      stopDoing: formData.stopDoing,
      priorities: filledPriorities,
    });

    setFormData({
      wentWell: '',
      blocking: '',
      stopDoing: '',
      priorities: ['', '', ''],
    });
    setIsFormOpen(false);
    toast.success('Weekly review saved! Priorities updated on Dashboard.');
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'EEEE, MMMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  const formatTime = (dateString) => {
    try {
      return format(new Date(dateString), 'h:mm a');
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-6" data-testid="weekly-review-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Weekly Review</h1>
          <p className="mt-1 text-zinc-500">Reflect on your week and set priorities</p>
        </div>
        {!isFormOpen && (
          <Button onClick={() => setIsFormOpen(true)} data-testid="new-review-btn">
            <Plus className="w-4 h-4 mr-2" strokeWidth={1.5} />
            New Review
          </Button>
        )}
      </div>

      {/* New Review Form */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border border-zinc-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg font-medium">
                  <CalendarCheck className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                  New Weekly Review
                  <span className="text-sm font-normal text-zinc-400 font-mono ml-2">
                    {format(new Date(), 'MMM d, yyyy')}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="wentWell" className="text-zinc-700">What went well this week?</Label>
                    <Textarea
                      id="wentWell"
                      value={formData.wentWell}
                      onChange={(e) => setFormData({ ...formData, wentWell: e.target.value })}
                      placeholder="Celebrate your wins..."
                      rows={3}
                      className="mt-1.5"
                      data-testid="went-well-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="blocking" className="text-zinc-700">What is blocking me?</Label>
                    <Textarea
                      id="blocking"
                      value={formData.blocking}
                      onChange={(e) => setFormData({ ...formData, blocking: e.target.value })}
                      placeholder="Identify obstacles..."
                      rows={3}
                      className="mt-1.5"
                      data-testid="blocking-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="stopDoing" className="text-zinc-700">What should I stop doing?</Label>
                    <Textarea
                      id="stopDoing"
                      value={formData.stopDoing}
                      onChange={(e) => setFormData({ ...formData, stopDoing: e.target.value })}
                      placeholder="What's not serving you..."
                      rows={3}
                      className="mt-1.5"
                      data-testid="stop-doing-input"
                    />
                  </div>

                  <div>
                    <Label className="text-zinc-700">Top 3 Priorities for Next Week</Label>
                    <p className="text-xs text-zinc-400 mb-2">These will appear on your Dashboard</p>
                    <div className="space-y-2">
                      {[0, 1, 2].map((index) => (
                        <div key={index} className="flex items-center gap-2">
                          <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-zinc-900 text-white text-xs font-medium rounded-full">
                            {index + 1}
                          </span>
                          <Input
                            value={formData.priorities[index]}
                            onChange={(e) => handlePriorityChange(index, e.target.value)}
                            placeholder={`Priority ${index + 1}`}
                            data-testid={`priority-${index + 1}-input`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1" data-testid="submit-review-btn">
                      Save Review
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setIsFormOpen(false)}
                      data-testid="cancel-review-btn"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Past Reviews */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-zinc-900">Past Reviews</h2>
        
        {weeklyReviews.length > 0 ? (
          <div className="space-y-3">
            {weeklyReviews.map((review) => (
              <Card 
                key={review.id} 
                className="border border-zinc-200/60 shadow-sm"
                data-testid={`review-card-${review.id}`}
              >
                <CardContent className="p-4">
                  <button
                    className="w-full flex items-center justify-between text-left"
                    onClick={() => setExpandedReview(expandedReview === review.id ? null : review.id)}
                    data-testid={`toggle-review-${review.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-zinc-100 rounded-lg">
                        <CalendarCheck className="w-4 h-4 text-zinc-600" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="font-medium text-zinc-900">{formatDate(review.date)}</p>
                        <p className="text-xs text-zinc-400 font-mono">{formatTime(review.date)}</p>
                      </div>
                    </div>
                    {expandedReview === review.id ? (
                      <ChevronUp className="w-5 h-5 text-zinc-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-400" />
                    )}
                  </button>

                  <AnimatePresence>
                    {expandedReview === review.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-zinc-100 space-y-4"
                      >
                        {review.wentWell && (
                          <div>
                            <h4 className="text-sm font-medium text-zinc-600 mb-1">What went well</h4>
                            <p className="text-sm text-zinc-700 whitespace-pre-wrap">{review.wentWell}</p>
                          </div>
                        )}

                        {review.blocking && (
                          <div>
                            <h4 className="text-sm font-medium text-zinc-600 mb-1">What was blocking</h4>
                            <p className="text-sm text-zinc-700 whitespace-pre-wrap">{review.blocking}</p>
                          </div>
                        )}

                        {review.stopDoing && (
                          <div>
                            <h4 className="text-sm font-medium text-zinc-600 mb-1">What to stop doing</h4>
                            <p className="text-sm text-zinc-700 whitespace-pre-wrap">{review.stopDoing}</p>
                          </div>
                        )}

                        {review.priorities && review.priorities.length > 0 && (
                          <div>
                            <h4 className="text-sm font-medium text-zinc-600 mb-2">Priorities set</h4>
                            <ul className="space-y-1">
                              {review.priorities.map((priority, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm">
                                  <span className="w-5 h-5 flex items-center justify-center bg-zinc-200 text-zinc-600 text-xs font-medium rounded-full">
                                    {idx + 1}
                                  </span>
                                  <span className="text-zinc-700">{priority}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border border-dashed border-zinc-300">
            <CardContent className="py-12 text-center">
              <CalendarCheck className="w-12 h-12 mx-auto text-zinc-300" strokeWidth={1} />
              <p className="mt-4 text-zinc-500">No reviews yet. Start your first weekly review!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
