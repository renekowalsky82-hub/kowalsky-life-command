import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { motion } from 'framer-motion';
import { Target, Folder, AlertCircle, Lightbulb } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const item = {
  hidden: { opacity: 0, y: 12 },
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

export default function Dashboard() {
  const { projects, lifeAreas, ideas, currentPriorities, isLoaded } = useData();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-zinc-400">Loading...</div>
      </div>
    );
  }

  const activeProjects = projects.filter(p => p.status === 'active');
  const areasNeedingAttention = lifeAreas.filter(a => a.status === 'needs attention' || a.status === 'critical');
  const recentIdeas = ideas.slice(0, 5);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
      data-testid="dashboard"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Dashboard</h1>
        <p className="mt-1 text-zinc-500">Your personal command center overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Priorities Card */}
        <motion.div variants={item} className="md:col-span-2">
          <Card className="border border-zinc-200/60 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg font-medium">
                <Target className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                Top 3 Priorities This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentPriorities.length > 0 ? (
                <ul className="space-y-3">
                  {currentPriorities.map((priority, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-zinc-900 text-white text-xs font-medium rounded-full">
                        {index + 1}
                      </span>
                      <span className="text-zinc-700">{priority}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-400 text-sm">
                  No priorities set. Complete a weekly review to set your priorities.
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Areas Needing Attention */}
        <motion.div variants={item}>
          <Card className="border border-zinc-200/60 shadow-sm hover:shadow-md transition-shadow h-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg font-medium">
                <AlertCircle className="w-5 h-5 text-amber-600" strokeWidth={1.5} />
                Needs Attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              {areasNeedingAttention.length > 0 ? (
                <ul className="space-y-2">
                  {areasNeedingAttention.map((area) => (
                    <li key={area.id} className="flex items-center justify-between">
                      <span className="text-sm text-zinc-700">{area.name}</span>
                      <StatusBadge status={area.status} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-400 text-sm">All areas are in good shape!</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Projects */}
        <motion.div variants={item} className="md:col-span-2">
          <Card className="border border-zinc-200/60 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg font-medium">
                <Folder className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                Active Projects
                <Badge variant="secondary" className="ml-2">{activeProjects.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeProjects.length > 0 ? (
                <div className="space-y-3">
                  {activeProjects.slice(0, 5).map((project) => (
                    <div key={project.id} className="flex items-center justify-between py-2 border-b border-zinc-100 last:border-0">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-zinc-800">{project.project_name}</span>
                        <CategoryBadge category={project.category} />
                      </div>
                      <span className="text-sm text-zinc-500">{project.next_step}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-400 text-sm">No active projects</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Ideas */}
        <motion.div variants={item}>
          <Card className="border border-zinc-200/60 shadow-sm hover:shadow-md transition-shadow h-full">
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
                    <li key={idea.id} className="text-sm">
                      <span className="text-zinc-700">{idea.idea}</span>
                      <span className="text-zinc-400 ml-2">• {idea.category}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-400 text-sm">No ideas captured yet</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
