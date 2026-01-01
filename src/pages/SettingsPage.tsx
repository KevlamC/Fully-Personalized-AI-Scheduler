import { useState } from 'react';
import { Edit2, Trash2, Copy, Save, X, Plus, AlertCircle } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { energyColors } from '../lib/colors';
import type { Task } from '../lib/types';

interface SettingsPageProps {
  tasks: Task[];
}

export function SettingsPage({ tasks }: SettingsPageProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Your Tasks</h2>
          <Button size="sm" variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </Button>
        </div>

        <div className="space-y-3">
          {tasks.map((task) => (
            <Card
              key={task.id}
              hover
              className={`cursor-pointer transition-all duration-200 ${
                selectedTask?.id === task.id ? 'ring-2 ring-blue-500 border-blue-200' : ''
              }`}
              onClick={() => {
                setSelectedTask(task);
                setIsEditing(false);
              }}
            >
              <CardBody className={`${energyColors[task.energy_type].bg}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{task.title}</h3>
                      <Badge variant="default" size="sm">{task.energy_type}</Badge>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <span>{task.duration}m</span>
                      <span>•</span>
                      <span>{task.category.replace('_', ' ')}</span>
                      <span>•</span>
                      <Badge variant={task.overwhelm_risk === 'HIGH' ? 'danger' : task.overwhelm_risk === 'MEDIUM' ? 'warning' : 'success'} size="sm">
                        {task.overwhelm_risk}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTask(task);
                        setIsEditing(true);
                      }}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      <div className="lg:sticky lg:top-24">
        {selectedTask ? (
          isEditing ? (
            <TaskEditForm task={selectedTask} onCancel={() => setIsEditing(false)} />
          ) : (
            <TaskDetailView task={selectedTask} onEdit={() => setIsEditing(true)} />
          )
        ) : (
          <Card>
            <CardBody className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">Select a task to view details</p>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}

function TaskDetailView({ task, onEdit }: { task: Task; onEdit: () => void }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{task.title}</CardTitle>
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="secondary" onClick={onEdit}>
              <Edit2 className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button size="sm" variant="ghost">
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardBody className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-gray-600 mb-1">Duration</div>
            <div className="font-semibold text-gray-900">{task.duration} minutes</div>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1">Priority</div>
            <div className="flex items-center">
              {Array.from({ length: task.priority_score }).map((_, i) => (
                <div key={i} className="w-5 h-5 text-yellow-400">★</div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1">Category</div>
            <Badge variant="default">{task.category.replace('_', ' ')}</Badge>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1">Energy Type</div>
            <Badge variant="info">{task.energy_type}</Badge>
          </div>
        </div>

        <div className="border-t pt-4">
          <h4 className="font-semibold text-gray-900 mb-3">Psychology Dimensions</h4>
          <div className="space-y-3">
            <div>
              <div className="text-xs text-gray-600 mb-1">Progression Path</div>
              <div className="text-sm text-gray-900">{task.progression_path}</div>
              <div className="text-xs text-gray-500 mt-0.5">
                {task.progression_path === 'GROWING' && 'Gets harder each week'}
                {task.progression_path === 'STATIC' && 'Same effort every time'}
                {task.progression_path === 'DECLINING' && 'Gets easier over time'}
              </div>
            </div>

            <div>
              <div className="text-xs text-gray-600 mb-1">Time Structure</div>
              <div className="text-sm text-gray-900">{task.time_structure}</div>
            </div>

            <div>
              <div className="text-xs text-gray-600 mb-1">Lifecycle Status</div>
              <div className="text-sm text-gray-900">{task.lifecycle_status}</div>
            </div>

            <div>
              <div className="text-xs text-gray-600 mb-1">Mood Required</div>
              <div className="text-sm text-gray-900">{task.mood_required.replace('_', ' ')}</div>
            </div>

            <div>
              <div className="text-xs text-gray-600 mb-1">Overwhelm Risk</div>
              <Badge variant={task.overwhelm_risk === 'HIGH' ? 'danger' : task.overwhelm_risk === 'MEDIUM' ? 'warning' : 'success'}>
                {task.overwhelm_risk}
              </Badge>
            </div>
          </div>
        </div>

        {task.avoidance_signals.length > 0 && (
          <div className="border-t pt-4">
            <h4 className="font-semibold text-gray-900 mb-2">Avoidance Signals</h4>
            <div className="flex flex-wrap gap-2">
              {task.avoidance_signals.map((signal, idx) => (
                <Badge key={idx} variant="warning">{signal.replace('_', ' ')}</Badge>
              ))}
            </div>
          </div>
        )}

        <div className="border-t pt-4">
          <h4 className="font-semibold text-gray-900 mb-3">Tracking Stats</h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-gray-600">Times Completed</div>
              <div className="font-semibold text-gray-900">{task.completion_count}</div>
            </div>
            <div>
              <div className="text-gray-600">Times Skipped</div>
              <div className="font-semibold text-gray-900">{task.times_skipped}</div>
            </div>
            <div>
              <div className="text-gray-600">Times Rescheduled</div>
              <div className="font-semibold text-gray-900">{task.times_rescheduled}</div>
            </div>
            <div>
              <div className="text-gray-600">Last Completed</div>
              <div className="font-semibold text-gray-900">
                {task.last_completed ? new Date(task.last_completed).toLocaleDateString() : 'Never'}
              </div>
            </div>
          </div>
        </div>

        {task.deadline && (
          <div className="border-t pt-4">
            <div className="text-xs text-gray-600 mb-1">Deadline</div>
            <div className="font-semibold text-gray-900">
              {new Date(task.deadline).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
}

function TaskEditForm({ task, onCancel }: { task: Task; onCancel: () => void }) {
  const [formData, setFormData] = useState(task);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Task</CardTitle>
          <Button size="sm" variant="ghost" onClick={onCancel}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardBody className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority (1-5)</label>
            <select
              value={formData.priority_score}
              onChange={(e) => setFormData({ ...formData, priority_score: parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n} {'★'.repeat(n)}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Energy Type</label>
          <select
            value={formData.energy_type}
            onChange={(e) => setFormData({ ...formData, energy_type: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="DEEP">DEEP - Intense focus required</option>
            <option value="MEDIUM">MEDIUM - Moderate concentration</option>
            <option value="LOW">LOW - Autopilot OK</option>
            <option value="ENERGIZING">ENERGIZING - Builds energy</option>
            <option value="RESTORATIVE">RESTORATIVE - Recovers energy</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Progression Path</label>
          <select
            value={formData.progression_path}
            onChange={(e) => setFormData({ ...formData, progression_path: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="GROWING">GROWING - Gets harder each week</option>
            <option value="STATIC">STATIC - Same effort every time</option>
            <option value="DECLINING">DECLINING - Gets easier over time</option>
            <option value="CYCLICAL">CYCLICAL - Varies by season</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time Structure</label>
          <select
            value={formData.time_structure}
            onChange={(e) => setFormData({ ...formData, time_structure: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="DAILY">DAILY - Every day</option>
            <option value="WEEKLY">WEEKLY - Once a week</option>
            <option value="MONTHLY">MONTHLY - Once a month</option>
            <option value="AS_NEEDED">AS_NEEDED - No fixed schedule</option>
            <option value="CYCLICAL">CYCLICAL - Varies</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lifecycle Status</label>
          <select
            value={formData.lifecycle_status}
            onChange={(e) => setFormData({ ...formData, lifecycle_status: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="PERMANENT">PERMANENT - Always recurring</option>
            <option value="TEMPORARY">TEMPORARY - One-time project</option>
            <option value="SEASONAL">SEASONAL - Active certain times</option>
            <option value="UNKNOWN">UNKNOWN - Not yet classified</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mood Required</label>
          <select
            value={formData.mood_required}
            onChange={(e) => setFormData({ ...formData, mood_required: e.target.value as any })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="HIGH">HIGH - Need to feel energized</option>
            <option value="MEDIUM">MEDIUM - Moderate motivation needed</option>
            <option value="LOW">LOW - Minimal motivation needed</option>
            <option value="NEUTRAL">NEUTRAL - Mood doesn't matter</option>
            <option value="CAN_DO_UNMOTIVATED">CAN_DO_UNMOTIVATED - Can do even when unmotivated</option>
          </select>
        </div>

        <div className="flex space-x-3 pt-4 border-t">
          <Button variant="primary" className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
