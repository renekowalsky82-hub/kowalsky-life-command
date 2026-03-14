import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { motion } from 'framer-motion';
import { Target, Folder, AlertCircle, Lightbulb, CalendarCheck, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0 }
};

function StatusBadge({ status }) {
  const styles = {
    good: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'needs attention': 'bg-amber-50 text-amber-700 border-amber-200',
    critical: 'bg-red-50 text-red-700 border-red-200',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full border ${styles[status] || styles.good}`}>
      {status}
    </span>
  );
}

function ProgressBadge({ status }) {
  const config = {
    'on track': { label: 'On Track', classes: 'bg-emerald-500 text-white' },
    'slow': { label: 'Slow', classes: 'bg-amber-500 text-white' },
    'blocked': { label: 'Blocked', classes: 'bg-red-500 text-white' },
  };
  const { label, classes } = config[status] || config['on track'];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded ${classes}`}>
      {label}
    </span>
  );
}

function CategoryBadge({ category }) {
  const styles = {
    business: 'bg-blue-100 text-blue-700',
    personal: 'bg-purple-100 text-purple-700',
    home: 'bg-orange-100 text-orange-700',
    health: 'bg-emerald-100 text-emerald-700',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${styles[category] || 'bg-zinc-100 text-zinc-600'}`}>
      {category}
    </span>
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

  // Sort projects by importance (highest first), filter active
  const sortedProjects = [...projects]
    .filter(p => p.status === 'active')
    .sort((a, b) => b.importance - a.importance);

  // Sort life areas: critical first, then needs attention
  const areasNeedingAttention = lifeAreas
    .filter(a => a.status === 'needs attention' || a.status === 'critical')
    .sort((a, b) => {
      if (a.status === 'critical' && b.status !== 'critical') return -1;
      if (b.status === 'critical' && a.status !== 'critical') return 1;
      return 0;
    });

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
      className="space-y-12"
      data-testid="dashboard"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Dashboard</h1>
        <p className="mt-2 text-zinc-500">Your personal command center</p>
      </div>

      {/* ========== SECTION 1: TOP 3 PRIORITIES (LARGEST & MOST PROMINENT) ========== */}
      <motion.section variants={item}>
        <Card className="border-2 border-zinc-900 shadow-xl bg-zinc-50">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center gap-4">
              <div className="p-3 bg-zinc-900 rounded-xl">
                <Target className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <span className="text-2xl font-semibold tracking-tight">Top 3 Priorities This Week</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-8">
            {currentPriorities.length > 0 ? (
              <ul className="space-y-5">
                {currentPriorities.map((priority, index) => (
                  <li key={index} className="flex items-start gap-5">
                    <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-zinc-900 text-white text-lg font-bold rounded-full">
                      {index + 1}
                    </span>
                    <span className="text-xl text-zinc-800 pt-1.5 leading-relaxed">{priority}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <p className="text-zinc-500 text-lg">
                  No priorities set yet. Complete a weekly review to set your focus.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.section>

      {/* ========== SECTION 2: LIFE AREAS NEEDING ATTENTION ========== */}
      {areasNeedingAttention.length > 0 && (
        <motion.section variants={item}>
          <div className="mb-4">
            <h2 className="text-lg font-medium text-zinc-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-600" strokeWidth={1.5} />
              Life Areas Needing Attention
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {areasNeedingAttention.map((area) => (
              <Card key={area.id} className={`border-2 ${area.status === 'critical' ? 'border-red-300 bg-red-50/30' : 'border-amber-300 bg-amber-50/30'}`}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-zinc-900">{area.name}</h3>
                    <StatusBadge status={area.status} />
                  </div>
                  {area.short_note && (
                    <p className="text-sm text-zinc-600">{area.short_note}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>
      )}

      {/* ========== SECTION 3: ACTIVE PROJECTS ========== */}
      <motion.section variants={item}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-zinc-900 flex items-center gap-2">
            <Folder className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
            Active Projects
          </h2>
          <span className="text-sm text-zinc-400">Sorted by importance</span>
        </div>
        {sortedProjects.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {sortedProjects.slice(0, 6).map((project, index) => (
              <Card 
                key={project.id} 
                className={`border transition-all hover:shadow-md ${index === 0 ? 'border-blue-200 bg-blue-50/30' : 'border-zinc-200'}`}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-zinc-900 mb-1">{project.project_name}</h3>
                      <div className="flex items-center gap-2">
                        <CategoryBadge category={project.category} />
                        <ProgressBadge status={project.progress_status || 'on track'} />
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div
                          key={star}
                          className={`w-2 h-2 rounded-full ${star <= project.importance ? 'bg-zinc-800' : 'bg-zinc-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                  {project.next_step && (
                    <p className="text-sm text-zinc-600 bg-zinc-100 rounded-lg px-3 py-2">
                      → {project.next_step}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border border-dashed border-zinc-300">
            <CardContent className="py-8 text-center">
              <p className="text-zinc-400">No active projects</p>
            </CardContent>
          </Card>
        )}
      </motion.section>

      {/* ========== SECTION 4: RECENT IDEAS ========== */}
      <motion.section variants={item}>
        <div className="mb-4">
          <h2 className="text-lg font-medium text-zinc-900 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" strokeWidth={1.5} />
            Recent Ideas
          </h2>
        </div>
        {recentIdeas.length > 0 ? (
          <Card className="border border-zinc-200">
            <CardContent className="p-5">
              <ul className="divide-y divide-zinc-100">
                {recentIdeas.map((idea) => (
                  <li key={idea.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-800">{idea.idea}</span>
                      <span className="text-xs text-zinc-400 bg-zinc-100 px-2 py-1 rounded">{idea.category}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ) : (
          <Card className="border border-dashed border-zinc-300">
            <CardContent className="py-6 text-center">
              <p className="text-zinc-400 text-sm">No ideas captured yet</p>
            </CardContent>
          </Card>
        )}
      </motion.section>

      {/* ========== SECTION 5: LAST WEEKLY REVIEW (SMALL) ========== */}
      {lastReview && (
        <motion.section variants={item}>
          <Card className="border border-zinc-200 bg-zinc-50/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <CalendarCheck className="w-4 h-4" strokeWidth={1.5} />
                <span>Last review: {formatReviewDate(lastReview.date)}</span>
                {lastReview.wentWell && (
                  <>
                    <span className="text-zinc-300">•</span>
                    <span className="text-zinc-600 truncate max-w-xs">{lastReview.wentWell}</span>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.section>
      )}
    </motion.div>
  );
}
