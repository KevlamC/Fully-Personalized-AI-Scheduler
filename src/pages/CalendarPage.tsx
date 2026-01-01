import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Zap, Coffee, Star } from 'lucide-react';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { energyColors, priorityColors } from '../lib/colors';
import type { Task, EnergyType } from '../lib/types';

interface CalendarPageProps {
  tasks: Task[];
}

export function CalendarPage({ tasks }: CalendarPageProps) {
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="sm">Today</Button>
            <Button variant="ghost" size="sm">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {(['day', 'week', 'month'] as const).map((mode) => (
            <Button
              key={mode}
              variant={viewMode === mode ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setViewMode(mode)}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {viewMode === 'day' && <DayView tasks={tasks} date={selectedDate} />}
      {viewMode === 'week' && <WeekView tasks={tasks} />}
      {viewMode === 'month' && <MonthView tasks={tasks} />}
    </div>
  );
}

function DayView({ tasks, date }: { tasks: Task[]; date: Date }) {
  const mockSchedule = [
    { time: '09:00', task: tasks[0], duration: 90 },
    { time: '10:30', isBreak: true, type: 'MINI', duration: 15 },
    { time: '10:45', task: tasks[1], duration: 90 },
    { time: '12:15', isBreak: true, type: 'MICRO', duration: 15 },
    { time: '12:30', task: tasks[5], duration: 60 },
    { time: '13:30', task: tasks[2], duration: 30 }
  ];

  const totalEnergy = 14.25;
  const capacityPercent = 14;

  return (
    <div className="space-y-4">
      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-transparent">
        <CardBody>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </h3>
              <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                <span>Tasks: 4</span>
                <span>•</span>
                <span>Breaks: 2</span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <Badge variant="success">HEALTHY</Badge>
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{totalEnergy} pts</div>
              <div className="text-sm text-gray-600">{capacityPercent}% capacity</div>
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="space-y-3">
        {mockSchedule.map((slot, idx) => (
          <Card key={idx} hover className="group">
            {slot.isBreak ? (
              <CardBody className="bg-gradient-to-r from-amber-50 to-transparent">
                <div className="flex items-center space-x-4">
                  <div className="w-16 text-sm font-medium text-gray-600">{slot.time}</div>
                  <div className="flex-1 flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                      <Coffee className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-amber-900">{slot.type} Break</div>
                      <div className="text-sm text-amber-700">{slot.duration}m • Recovery after intense focus</div>
                    </div>
                  </div>
                </div>
              </CardBody>
            ) : slot.task ? (
              <CardBody className={`${energyColors[slot.task.energy_type as EnergyType].bg} transition-all duration-200`}>
                <div className="flex items-start space-x-4">
                  <div className="w-16 text-sm font-medium text-gray-600">{slot.time}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="default" size="sm">{slot.task.energy_type}</Badge>
                          <h4 className="font-semibold text-gray-900">{slot.task.title}</h4>
                        </div>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{slot.duration}m</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Zap className="w-3.5 h-3.5" />
                            <span>{(slot.duration / 60 * 3).toFixed(1)} pts</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            {Array.from({ length: slot.task.priority_score }).map((_, i) => (
                              <Star key={i} className={`w-3 h-3 fill-current ${priorityColors[slot.task!.priority_score - 1].color}`} />
                            ))}
                          </span>
                        </div>
                      </div>
                    </div>
                    {slot.task.deadline && (
                      <div className="text-xs text-gray-500 mt-1">
                        Due: {new Date(slot.task.deadline).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              </CardBody>
            ) : null}
          </Card>
        ))}
      </div>

      <Card className="border-emerald-200 bg-emerald-50">
        <CardBody>
          <div className="flex items-center space-x-2 text-sm">
            <Zap className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-900">
              Total: <strong>{totalEnergy} pts</strong> ({capacityPercent}% capacity, HEALTHY)
            </span>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

function WeekView({ tasks }: { tasks: Task[] }) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const mockWeekData = [
    { tasks: 3, capacity: 45, energy: 12.5 },
    { tasks: 4, capacity: 67, energy: 18.5 },
    { tasks: 6, capacity: 92, energy: 25.3 },
    { tasks: 2, capacity: 34, energy: 9.5 },
    { tasks: 5, capacity: 88, energy: 24.2 },
    { tasks: 1, capacity: 23, energy: 6.4 },
    { tasks: 0, capacity: 0, energy: 0 }
  ];

  const getCapacityColor = (capacity: number) => {
    if (capacity <= 60) return 'bg-emerald-500';
    if (capacity <= 80) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="grid grid-cols-7 gap-4">
      {days.map((day, idx) => {
        const data = mockWeekData[idx];
        return (
          <Card key={day} hover>
            <CardBody className="text-center space-y-3">
              <div className="font-semibold text-gray-900">{day}</div>
              <div className="text-3xl font-bold text-gray-900">{idx + 9}</div>
              <div className="space-y-1">
                <div className="text-sm text-gray-600">{data.tasks} tasks</div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getCapacityColor(data.capacity)} transition-all duration-300`}
                    style={{ width: `${data.capacity}%` }}
                  />
                </div>
                <div className="text-xs font-medium text-gray-700">{data.capacity}%</div>
              </div>
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}

function MonthView({ tasks }: { tasks: Task[] }) {
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeks = 5;
  const daysInMonth = 31;

  return (
    <Card>
      <CardBody className="p-4">
        <div className="grid grid-cols-7 gap-2">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
              {day}
            </div>
          ))}

          {Array.from({ length: 35 }).map((_, idx) => {
            const dayNum = idx - 2;
            const isCurrentMonth = dayNum >= 0 && dayNum < daysInMonth;
            const taskCount = isCurrentMonth ? Math.floor(Math.random() * 7) : 0;
            const capacity = isCurrentMonth ? Math.floor(Math.random() * 100) : 0;

            const getCapacityColor = () => {
              if (!isCurrentMonth) return 'bg-gray-50';
              if (capacity <= 60) return 'bg-emerald-50 border-emerald-200';
              if (capacity <= 80) return 'bg-amber-50 border-amber-200';
              return 'bg-red-50 border-red-200';
            };

            return (
              <div
                key={idx}
                className={`aspect-square rounded-lg border p-2 cursor-pointer transition-all duration-200 hover:shadow-md ${getCapacityColor()} ${
                  !isCurrentMonth ? 'opacity-30' : ''
                }`}
              >
                {isCurrentMonth && (
                  <>
                    <div className="text-sm font-medium text-gray-900">{dayNum + 1}</div>
                    {taskCount > 0 && (
                      <div className="mt-1 space-y-1">
                        <div className="text-xs text-gray-600">{taskCount}</div>
                        <div className="text-xs font-medium text-gray-700">{capacity}%</div>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
