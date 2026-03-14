import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { motion } from 'framer-motion';
import { Target, Folder, AlertCircle, Lightbulb, CalendarCheck, Clock, TrendingUp, TrendingDown, Pause } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};

const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 }
};

function StatusBadge({ status }) {
  const styles = {
    good: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'needs attention': 'bg-amber-50 text-amber-700 border-amber-200',
    critical: 'bg-red-50 text-red-700 border-red-200',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${styles[status] || styles.good}`}>
      {status}
    </span>
  );
}

function ProgressIndicator({ status }) {
  const config = {
    'on track': { icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    'slow': { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    'blocked': { icon: Pause, color: 'text-red-600', bg: 'bg-red-50' },
  };
  const { icon: Icon, color, bg } = config[status] || config['on track'];
  return (
    <div className={`flex items-center gap-1.5 px-2 py-1 rounded ${bg}`}>
      <Icon className={`w-3.5 h-3.5 ${color}`} strokeWidth={2} />
      <span className={`text-xs font-medium ${color}`}>{status}</span>
    </div>
  );
}

function CategoryBadge({ category }) {
  const styles = {
    business: 'bg-blue-50 text-blue-700 border-blue-200',
    personal: 'bg-purple-50 text-purple-700 border-purple-200',
    home: 'bg-orange-50 text-orange-700 border-orange-200',
    health: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${styles[category] || 'bg-zinc-100 text-zinc-600 border-zinc-200'}`}>
      {category}
    </span>
  );
}

function ImportanceStars({ importance }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <div
          key={star}
          className={`w-1.5 h-1.5 rounded-full ${star <= importance ? 'bg-zinc-900' : 'bg-zinc-200'}`}
        />
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { projects, lifeAreas, ideas, currentPriorities, weeklyReviews, isLoaded } = useData();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-zinc-400">Loading...</div>
      </div>
    );
  }

  // Sort projects by importance (highest first), then filter active
  const sortedProjects = [...projects]
    .filter(p => p.status === 'active')
    .sort((a, b) => b.importance - a.importance);

  // Sort life areas: critical first, then needs attention, then good
  const statusOrder = { critical: 0, 'needs attention': 1, good: 2 };
  const sortedLifeAreas = [...lifeAreas].sort((a, b) => 
    (statusOrder[a.status] ?? 2) - (statusOrder[b.status] ?? 2)
  );
  const areasNeedingAttention = sortedLifeAreas.filter(a => a.status === 'needs attention' || a.status === 'critical');

  const recentIdeas = ideas.slice(0, 4);
  const lastReview = weeklyReviews[0];

  const formatReviewDate = (dateString) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return 'Unknown';
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10"
      data-testid="dashboard"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Dashboard</h1>
        <p className="mt-1 text-zinc-500">Your personal command center overview</p>
      </div>

      {/* Top 3 Priorities - Highlighted Section */}
      <motion.div variants={item}>
        <Card className="border-2 border-zinc-900 shadow-lg bg-zinc-50">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl font-medium">
              <div className="p-2 bg-zinc-900 rounded-lg">
                <Target className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              Top 3 Priorities This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            {currentPriorities.length > 0 ? (
              <ul className="space-y-4">
                {currentPriorities.map((priority, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-zinc-900 text-white text-sm font-bold rounded-full">
                      {index + 1}
                    </span>
                    <span className="text-lg text-zinc-800 pt-1">{priority}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-6">
                <p className="text-zinc-500">
                  No priorities set yet. Complete a weekly review to set your focus.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Projects - Takes 2 columns */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="border border-zinc-200/60 shadow-sm h-full">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-lg font-medium">
                  <Folder className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                  Active Projects
                </div>
                <Badge variant="secondary" className="text-xs">{sortedProjects.length} active</Badge>
              </CardTitle>
              <p className="text-xs text-zinc-400 mt-1">Sorted by importance</p>
            </CardHeader>
            <CardContent>
              {sortedProjects.length > 0 ? (
                <div className="space-y-4">
                  {sortedProjects.slice(0, 5).map((project, index) => (
                    <div 
                      key={project.id} 
                      className={`p-4 rounded-xl border transition-all ${
                        index === 0 ? 'bg-blue-50/50 border-blue-200' : 'bg-white border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <h3 className="font-medium text-zinc-900">{project.project_name}</h3>
                            <ImportanceStars importance={project.importance} />
                          </div>
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <CategoryBadge category={project.category} />
                            <ProgressIndicator status={project.progress_status || 'on track'} />
                          </div>
                          <p className="text-sm text-zinc-600">{project.next_step}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-400 text-sm text-center py-6">No active projects</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Areas Needing Attention */}
          <motion.div variants={item}>
            <Card className="border border-zinc-200/60 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg font-medium">
                  <AlertCircle className="w-5 h-5 text-amber-600" strokeWidth={1.5} />
                  Needs Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                {areasNeedingAttention.length > 0 ? (
                  <ul className="space-y-3">
                    {areasNeedingAttention.map((area) => (
                      <li key={area.id} className="flex items-center justify-between py-2 border-b border-zinc-100 last:border-0">
                        <div>
                          <span className="text-sm font-medium text-zinc-800">{area.name}</span>
                          {area.short_note && (
                            <p className="text-xs text-zinc-500 mt-0.5">{area.short_note}</p>
                          )}
                        </div>
                        <StatusBadge status={area.status} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-emerald-600 text-sm font-medium">All areas are in good shape!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Last Weekly Review */}
          <motion.div variants={item}>
            <Card className="border border-zinc-200/60 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg font-medium">
                  <CalendarCheck className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                  Last Weekly Review
                </CardTitle>
              </CardHeader>
              <CardContent>
                {lastReview ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      {formatReviewDate(lastReview.date)}
                    </div>
                    {lastReview.wentWell && (
                      <div>
                        <p className="text-xs font-medium text-zinc-500 mb-1">What went well</p>
                        <p className="text-sm text-zinc-700 line-clamp-2">{lastReview.wentWell}</p>
                      </div>
                    )}
                    {lastReview.blocking && (
                      <div>
                        <p className="text-xs font-medium text-zinc-500 mb-1">Blocking</p>
                        <p className="text-sm text-zinc-700 line-clamp-2">{lastReview.blocking}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-zinc-400 text-sm text-center py-4">
                    No reviews yet. Start your first weekly review!
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Ideas */}
          <motion.div variants={item}>
            <Card className="border border-zinc-200/60 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg font-medium">
                  <Lightbulb className="w-5 h-5 text-amber-500" strokeWidth={1.5} />
                  Recent Ideas
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recentIdeas.length > 0 ? (
                  <ul className="space-y-2">
                    {recentIdeas.map((idea) => (
                      <li key={idea.id} className="text-sm py-1.5 border-b border-zinc-100 last:border-0">
                        <span className="text-zinc-700">{idea.idea}</span>
                        <span className="text-zinc-400 text-xs ml-2">• {idea.category}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-zinc-400 text-sm text-center py-4">No ideas captured yet</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
