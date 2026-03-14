import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, ChevronDown, ChevronUp, Plus, Clock, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { format, formatDistanceToNow } from 'date-fns';

export default function WeeklyReview() {
  const { weeklyReviews, addWeeklyReview, currentPriorities, isLoaded } = useData();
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

  const lastReview = weeklyReviews[0];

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

  const formatRelative = (dateString) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-8" data-testid="weekly-review-page">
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

      {/* Current Priorities Display */}
      {!isFormOpen && currentPriorities.length > 0 && (
        <Card className="border-2 border-zinc-900 bg-zinc-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg font-medium">
              <CheckCircle2 className="w-5 h-5 text-zinc-700" strokeWidth={2} />
              Current Week's Priorities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {currentPriorities.map((priority, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-zinc-900 text-white text-xs font-bold rounded-full">
                    {index + 1}
                  </span>
                  <span className="text-zinc-800">{priority}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Previous Review Reference */}
      {!isFormOpen && lastReview && (
        <Card className="border border-blue-200 bg-blue-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-base font-medium text-blue-900">
                <Clock className="w-4 h-4" strokeWidth={1.5} />
                Previous Review — {formatRelative(lastReview.date)}
              </div>
              <span className="text-xs text-blue-600 font-mono">{formatDate(lastReview.date)}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {lastReview.wentWell && (
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> What went well
                </p>
                <p className="text-sm text-blue-900">{lastReview.wentWell}</p>
              </div>
            )}
            {lastReview.blocking && (
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> What was blocking
                </p>
                <p className="text-sm text-blue-900">{lastReview.blocking}</p>
              </div>
            )}
            {lastReview.stopDoing && (
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1 flex items-center gap-1">
                  <XCircle className="w-3 h-3" /> What to stop doing
                </p>
                <p className="text-sm text-blue-900">{lastReview.stopDoing}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* New Review Form */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-2 border-zinc-300 shadow-lg">
              <CardHeader className="border-b border-zinc-200 bg-zinc-50">
                <CardTitle className="flex items-center gap-2 text-xl font-medium">
                  <CalendarCheck className="w-6 h-6 text-zinc-700" strokeWidth={1.5} />
                  New Weekly Review
                  <span className="text-sm font-normal text-zinc-500 font-mono ml-3">
                    {format(new Date(), 'EEEE, MMMM d, yyyy')}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Show previous review for reference while filling form */}
                {lastReview && (
                  <div className="mb-6 p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                    <p className="text-xs font-medium text-zinc-500 mb-2">Reference: Previous Review ({formatRelative(lastReview.date)})</p>
                    <div className="grid grid-cols-3 gap-4 text-xs">
                      {lastReview.wentWell && (
                        <div>
                          <p className="font-medium text-zinc-600 mb-1">Went well</p>
                          <p className="text-zinc-500 line-clamp-3">{lastReview.wentWell}</p>
                        </div>
                      )}
                      {lastReview.blocking && (
                        <div>
                          <p className="font-medium text-zinc-600 mb-1">Was blocking</p>
                          <p className="text-zinc-500 line-clamp-3">{lastReview.blocking}</p>
                        </div>
                      )}
                      {lastReview.priorities && lastReview.priorities.length > 0 && (
                        <div>
                          <p className="font-medium text-zinc-600 mb-1">Previous priorities</p>
                          <ul className="text-zinc-500 space-y-0.5">
                            {lastReview.priorities.map((p, i) => (
                              <li key={i} className="line-clamp-1">{i + 1}. {p}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="wentWell" className="text-zinc-700 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      What went well this week?
                    </Label>
                    <Textarea
                      id="wentWell"
                      value={formData.wentWell}
                      onChange={(e) => setFormData({ ...formData, wentWell: e.target.value })}
                      placeholder="Celebrate your wins..."
                      rows={3}
                      className="mt-2"
                      data-testid="went-well-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="blocking" className="text-zinc-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                      What is blocking me?
                    </Label>
                    <Textarea
                      id="blocking"
                      value={formData.blocking}
                      onChange={(e) => setFormData({ ...formData, blocking: e.target.value })}
                      placeholder="Identify obstacles..."
                      rows={3}
                      className="mt-2"
                      data-testid="blocking-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="stopDoing" className="text-zinc-700 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-500" />
                      What should I stop doing?
                    </Label>
                    <Textarea
                      id="stopDoing"
                      value={formData.stopDoing}
                      onChange={(e) => setFormData({ ...formData, stopDoing: e.target.value })}
                      placeholder="What's not serving you..."
                      rows={3}
                      className="mt-2"
                      data-testid="stop-doing-input"
                    />
                  </div>

                  <div className="bg-zinc-900 text-white rounded-xl p-6 -mx-2">
                    <Label className="text-white text-lg font-medium flex items-center gap-2 mb-2">
                      Top 3 Priorities for Next Week
                    </Label>
                    <p className="text-zinc-400 text-sm mb-4">These will appear on your Dashboard immediately</p>
                    <div className="space-y-3">
                      {[0, 1, 2].map((index) => (
                        <div key={index} className="flex items-center gap-3">
                          <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-white text-zinc-900 text-sm font-bold rounded-full">
                            {index + 1}
                          </span>
                          <Input
                            value={formData.priorities[index]}
                            onChange={(e) => handlePriorityChange(index, e.target.value)}
                            placeholder={`Priority ${index + 1}${index === 0 ? ' (required)' : ''}`}
                            className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                            data-testid={`priority-${index + 1}-input`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button type="submit" className="flex-1 h-12 text-base" data-testid="submit-review-btn">
                      Save Review & Update Dashboard
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setIsFormOpen(false)}
                      className="h-12"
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

      {/* Past Reviews History */}
      {weeklyReviews.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-zinc-900">Review History</h2>
          
          <div className="space-y-3">
            {weeklyReviews.map((review, index) => (
              <Card 
                key={review.id} 
                className={`border transition-all ${index === 0 && !isFormOpen ? 'border-zinc-300' : 'border-zinc-200/60'}`}
                data-testid={`review-card-${review.id}`}
              >
                <CardContent className="p-4">
                  <button
                    className="w-full flex items-center justify-between text-left"
                    onClick={() => setExpandedReview(expandedReview === review.id ? null : review.id)}
                    data-testid={`toggle-review-${review.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${index === 0 ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
                        <CalendarCheck className={`w-4 h-4 ${index === 0 ? 'text-white' : 'text-zinc-600'}`} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="font-medium text-zinc-900">{formatDate(review.date)}</p>
                        <p className="text-xs text-zinc-500 font-mono">{formatTime(review.date)} • {formatRelative(review.date)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {review.priorities && review.priorities.length > 0 && (
                        <span className="text-xs text-zinc-500 bg-zinc-100 px-2 py-1 rounded">
                          {review.priorities.length} priorities
                        </span>
                      )}
                      {expandedReview === review.id ? (
                        <ChevronUp className="w-5 h-5 text-zinc-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-zinc-400" />
                      )}
                    </div>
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
                            <h4 className="text-sm font-medium text-emerald-700 mb-1 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> What went well
                            </h4>
                            <p className="text-sm text-zinc-700 whitespace-pre-wrap bg-emerald-50 p-3 rounded-lg">{review.wentWell}</p>
                          </div>
                        )}

                        {review.blocking && (
                          <div>
                            <h4 className="text-sm font-medium text-amber-700 mb-1 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" /> What was blocking
                            </h4>
                            <p className="text-sm text-zinc-700 whitespace-pre-wrap bg-amber-50 p-3 rounded-lg">{review.blocking}</p>
                          </div>
                        )}

                        {review.stopDoing && (
                          <div>
                            <h4 className="text-sm font-medium text-red-700 mb-1 flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> What to stop doing
                            </h4>
                            <p className="text-sm text-zinc-700 whitespace-pre-wrap bg-red-50 p-3 rounded-lg">{review.stopDoing}</p>
                          </div>
                        )}

                        {review.priorities && review.priorities.length > 0 && (
                          <div>
                            <h4 className="text-sm font-medium text-zinc-700 mb-2">Priorities set</h4>
                            <ul className="space-y-2 bg-zinc-50 p-3 rounded-lg">
                              {review.priorities.map((priority, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm">
                                  <span className="w-5 h-5 flex items-center justify-center bg-zinc-800 text-white text-xs font-medium rounded-full">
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
        </div>
      )}

      {weeklyReviews.length === 0 && !isFormOpen && (
        <Card className="border border-dashed border-zinc-300">
          <CardContent className="py-12 text-center">
            <CalendarCheck className="w-12 h-12 mx-auto text-zinc-300" strokeWidth={1} />
            <p className="mt-4 text-zinc-500">No reviews yet. Start your first weekly review!</p>
            <Button className="mt-4" onClick={() => setIsFormOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> Start First Review
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
