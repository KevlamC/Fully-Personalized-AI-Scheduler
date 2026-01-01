import { TrendingUp, Coffee, AlertTriangle, Zap, BarChart3, Activity } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../components/Card';
import { Badge } from '../components/Badge';
import { ProgressBar } from '../components/ProgressBar';
import type { Task, EnergyAnalysis, OverwhelmAnalysis } from '../lib/types';

interface AnalysisPageProps {
  tasks: Task[];
  energyAnalysis: EnergyAnalysis;
  overwhelmAnalysis: OverwhelmAnalysis;
}

export function AnalysisPage({ tasks, energyAnalysis, overwhelmAnalysis }: AnalysisPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Smart Analysis</h2>
          <p className="text-gray-600">Deep insights into your schedule and patterns</p>
        </div>
      </div>

      <EnergyCapacitySection energyAnalysis={energyAnalysis} />
      <BreakManagementSection tasks={tasks} />
      <OverwhelmPatternSection overwhelmAnalysis={overwhelmAnalysis} tasks={tasks} />
      <TaskPortfolioSection tasks={tasks} />
    </div>
  );
}

function EnergyCapacitySection({ energyAnalysis }: { energyAnalysis: EnergyAnalysis }) {
  const getColorByLevel = () => {
    if (energyAnalysis.sustainability_level === 'HEALTHY') return 'green';
    if (energyAnalysis.sustainability_level === 'TIGHT') return 'yellow';
    return 'red';
  };

  const getVariantByLevel = () => {
    if (energyAnalysis.sustainability_level === 'HEALTHY') return 'success';
    if (energyAnalysis.sustainability_level === 'TIGHT') return 'warning';
    return 'danger';
  };

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-blue-50 to-transparent">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <span>Energy & Capacity Analysis</span>
          </CardTitle>
          <Badge variant={getVariantByLevel()}>{energyAnalysis.sustainability_level}</Badge>
        </div>
      </CardHeader>
      <CardBody className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Weekly Capacity</span>
            <span className="text-2xl font-bold text-gray-900">{energyAnalysis.sustainability_percentage}%</span>
          </div>
          <ProgressBar
            value={energyAnalysis.sustainability_percentage}
            max={100}
            color={getColorByLevel()}
            height="lg"
            showLabel={false}
          />
          <div className="mt-2 text-sm text-gray-600">
            Energy: {energyAnalysis.total_energy_needed}/100 points used • Available: {(100 - energyAnalysis.total_energy_needed).toFixed(1)} points
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-100">
            <div className="text-xs text-blue-600 font-medium mb-1">DEEP Work</div>
            <div className="text-xl font-bold text-blue-900">18 pts</div>
            <div className="text-xs text-blue-600">40%</div>
          </div>
          <div className="p-3 rounded-lg bg-violet-50 border border-violet-100">
            <div className="text-xs text-violet-600 font-medium mb-1">MEDIUM</div>
            <div className="text-xl font-bold text-violet-900">8 pts</div>
            <div className="text-xs text-violet-600">18%</div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
            <div className="text-xs text-emerald-600 font-medium mb-1">LOW</div>
            <div className="text-xl font-bold text-emerald-900">4 pts</div>
            <div className="text-xs text-emerald-600">9%</div>
          </div>
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-100">
            <div className="text-xs text-amber-600 font-medium mb-1">ENERGIZING</div>
            <div className="text-xl font-bold text-amber-900">-2 pts</div>
            <div className="text-xs text-amber-600">Builds energy</div>
          </div>
          <div className="p-3 rounded-lg bg-orange-50 border border-orange-100">
            <div className="text-xs text-orange-600 font-medium mb-1">RESTORATIVE</div>
            <div className="text-xl font-bold text-orange-900">-3 pts</div>
            <div className="text-xs text-orange-600">Recovers energy</div>
          </div>
        </div>

        {energyAnalysis.recommendations.length > 0 && (
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
            <div className="font-medium text-emerald-900 mb-2">Recommendations</div>
            <ul className="space-y-1 text-sm text-emerald-800">
              {energyAnalysis.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-0.5">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
          <div className="flex items-start space-x-3">
            <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <div className="font-medium text-blue-900 mb-1">3-Month Projection</div>
              <p className="text-sm text-blue-800">
                Growing tasks will add 12 pts/week. You'll hit capacity in 8 weeks. Consider:
              </p>
              <ul className="mt-2 space-y-1 text-sm text-blue-700">
                <li>• Reduce 1 growing task</li>
                <li>• Add more energizing activities</li>
                <li>• Lengthen timeline</li>
              </ul>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

function BreakManagementSection({ tasks }: { tasks: Task[] }) {
  const deepTasks = tasks.filter(t => t.energy_type === 'DEEP');

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-amber-50 to-transparent">
        <CardTitle className="flex items-center space-x-2">
          <Coffee className="w-5 h-5 text-amber-600" />
          <span>Break Management</span>
        </CardTitle>
      </CardHeader>
      <CardBody className="space-y-4">
        <div className="text-sm text-gray-600 mb-4">
          Daily breaks recommended: <strong className="text-gray-900">3</strong>
        </div>

        {deepTasks.slice(0, 3).map((task, idx) => (
          <div key={task.id} className="p-4 rounded-lg bg-amber-50 border border-amber-100">
            <div className="font-medium text-gray-900 mb-2">{task.title} ({task.duration}m {task.energy_type})</div>
            <div className="ml-4 flex items-start space-x-3">
              <Coffee className="w-4 h-4 text-amber-600 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-amber-900">MINI Break (15m) after</div>
                <div className="text-sm text-amber-700">Why: Recovery after intense focus</div>
              </div>
            </div>
          </div>
        ))}

        <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <div className="font-medium text-yellow-900 mb-1">Break Skipping Alert</div>
              <p className="text-sm text-yellow-800">
                Leetcode: You skip MINI breaks 60% of the time. This is why you feel drained.
              </p>
              <p className="text-sm text-yellow-700 mt-1">
                Try: Use phone timer, don't negotiate.
              </p>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

function OverwhelmPatternSection({ overwhelmAnalysis, tasks }: { overwhelmAnalysis: OverwhelmAnalysis; tasks: Task[] }) {
  const getLevelVariant = () => {
    if (overwhelmAnalysis.level === 'HEALTHY') return 'success';
    if (overwhelmAnalysis.level === 'MODERATE') return 'warning';
    return 'danger';
  };

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-orange-50 to-transparent">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span>Overwhelm Pattern Detection</span>
          </CardTitle>
          <Badge variant={getLevelVariant()}>{overwhelmAnalysis.level}</Badge>
        </div>
      </CardHeader>
      <CardBody className="space-y-6">
        <p className="text-sm text-gray-600">{overwhelmAnalysis.message}</p>

        {overwhelmAnalysis.yellow_flags.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-6 h-6 rounded bg-yellow-100 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
              </div>
              <h4 className="font-semibold text-gray-900">Yellow Flags (Caution)</h4>
            </div>
            <div className="space-y-3">
              {overwhelmAnalysis.yellow_flags.map((flag, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                  <div className="font-medium text-yellow-900 mb-2">{flag.type.replace(/_/g, ' ')}</div>
                  <div className="text-sm text-yellow-800 mb-1">
                    <strong>Details:</strong> {flag.details}
                  </div>
                  <div className="text-sm text-yellow-700">
                    <strong>Warning:</strong> {flag.warning}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {overwhelmAnalysis.red_flags.length === 0 && (
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded bg-emerald-100 flex items-center justify-center">
                <Activity className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="font-medium text-emerald-900">Red Flags (Immediate)</div>
            </div>
            <p className="text-sm text-emerald-700 mt-2 ml-8">None detected (Good!)</p>
          </div>
        )}

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Per-Task Avoidance Risk</h4>
          <div className="space-y-2">
            {overwhelmAnalysis.task_risks.map((risk) => {
              const task = tasks.find(t => t.id === risk.task_id);
              if (!task) return null;

              const getRiskColor = () => {
                if (risk.avoidance_risk_score <= 1) return 'bg-emerald-50 border-emerald-200 text-emerald-700';
                if (risk.avoidance_risk_score <= 2) return 'bg-yellow-50 border-yellow-200 text-yellow-700';
                return 'bg-red-50 border-red-200 text-red-700';
              };

              return (
                <div key={risk.task_id} className={`p-3 rounded-lg border ${getRiskColor()}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{task.title}</span>
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full mx-0.5 ${
                            i < risk.avoidance_risk_score ? 'bg-current' : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-sm opacity-90">{risk.why}</div>
                </div>
              );
            })}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

function TaskPortfolioSection({ tasks }: { tasks: Task[] }) {
  const energyDistribution = {
    DEEP: tasks.filter(t => t.energy_type === 'DEEP').length,
    MEDIUM: tasks.filter(t => t.energy_type === 'MEDIUM').length,
    LOW: tasks.filter(t => t.energy_type === 'LOW').length,
    RESTORATIVE: tasks.filter(t => t.energy_type === 'RESTORATIVE').length,
    ENERGIZING: tasks.filter(t => t.energy_type === 'ENERGIZING').length
  };

  const total = tasks.length;

  const progressionCounts = {
    GROWING: tasks.filter(t => t.progression_path === 'GROWING').length,
    STATIC: tasks.filter(t => t.progression_path === 'STATIC').length,
    DECLINING: tasks.filter(t => t.progression_path === 'DECLINING').length
  };

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-violet-50 to-transparent">
        <CardTitle className="flex items-center space-x-2">
          <Activity className="w-5 h-5 text-violet-600" />
          <span>Task Portfolio Analysis</span>
        </CardTitle>
      </CardHeader>
      <CardBody className="space-y-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Energy Types Distribution</h4>
          <div className="space-y-3">
            {Object.entries(energyDistribution).map(([type, count]) => {
              const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
              const colors: Record<string, { bg: string; text: string; progress: 'blue' | 'green' | 'yellow' | 'red' }> = {
                DEEP: { bg: 'bg-blue-50', text: 'text-blue-700', progress: 'blue' },
                MEDIUM: { bg: 'bg-violet-50', text: 'text-violet-700', progress: 'blue' },
                LOW: { bg: 'bg-emerald-50', text: 'text-emerald-700', progress: 'green' },
                RESTORATIVE: { bg: 'bg-orange-50', text: 'text-orange-700', progress: 'yellow' },
                ENERGIZING: { bg: 'bg-amber-50', text: 'text-amber-700', progress: 'yellow' }
              };

              return (
                <div key={type}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium ${colors[type].text}`}>
                      {type} ({count} {count === 1 ? 'task' : 'tasks'})
                    </span>
                    <span className="text-sm font-semibold text-gray-900">{percentage}%</span>
                  </div>
                  <ProgressBar value={percentage} max={100} color={colors[type].progress} showLabel={false} />
                </div>
              );
            })}
          </div>

          {energyDistribution.DEEP / total > 0.5 && (
            <div className="mt-4 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
              <p className="text-sm text-yellow-800">
                <strong>Portfolio Imbalance:</strong> You have {Math.round((energyDistribution.DEEP / total) * 100)}% deep work.
                Ideal is 40-50% but you need MORE recovery activities.
              </p>
            </div>
          )}
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Progression Paths</h4>
          <div className="space-y-2">
            {progressionCounts.GROWING > 0 && (
              <div className="flex items-center space-x-2 text-sm">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <span className="text-gray-700">
                  <strong className="text-gray-900">GROWING ({progressionCounts.GROWING}):</strong>{' '}
                  {tasks.filter(t => t.progression_path === 'GROWING').map(t => t.title).join(', ')}
                </span>
              </div>
            )}
            {progressionCounts.STATIC > 0 && (
              <div className="flex items-center space-x-2 text-sm">
                <Activity className="w-4 h-4 text-emerald-600" />
                <span className="text-gray-700">
                  <strong className="text-gray-900">STATIC ({progressionCounts.STATIC}):</strong> Daily tasks, Chores
                </span>
              </div>
            )}
            {progressionCounts.DECLINING === 0 && (
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-500">
                  <strong>DECLINING (0):</strong> None
                </span>
              </div>
            )}
          </div>

          {progressionCounts.GROWING >= 3 && (
            <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-800">
                <strong>Risk Alert:</strong> {progressionCounts.GROWING} growing tasks = stress.
                Add 1-2 STATIC or DECLINING tasks for stability.
              </p>
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
