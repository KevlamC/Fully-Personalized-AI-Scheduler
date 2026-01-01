export type EnergyType = 'DEEP' | 'MEDIUM' | 'LOW' | 'ENERGIZING' | 'RESTORATIVE';
export type ProgressionPath = 'STATIC' | 'GROWING' | 'DECLINING' | 'CYCLICAL';
export type TimeStructure = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'AS_NEEDED' | 'CYCLICAL';
export type LifecycleStatus = 'PERMANENT' | 'TEMPORARY' | 'SEASONAL' | 'UNKNOWN';
export type MoodLevel = 'HIGH' | 'MEDIUM' | 'LOW' | 'NEUTRAL' | 'CAN_DO_UNMOTIVATED';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
export type TaskCategory = 'DEEP_WORK' | 'HIGH_RISK' | 'CASUAL' | 'COMMUTE_PREP' | 'MICRO';
export type BreakType = 'MICRO' | 'MINI' | 'MACRO';
export type SustainabilityLevel = 'HEALTHY' | 'TIGHT' | 'UNSUSTAINABLE';
export type OverwhelmLevel = 'HEALTHY' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export interface Task {
  id: string;
  title: string;
  duration: number;
  deadline: string | null;
  priority_score: 1 | 2 | 3 | 4 | 5;
  category: TaskCategory;
  energy_type: EnergyType;
  progression_path: ProgressionPath;
  time_structure: TimeStructure;
  lifecycle_status: LifecycleStatus;
  mood_required: MoodLevel;
  break_required: number | null;
  dependencies: string[];
  overwhelm_risk: RiskLevel;
  avoidance_signals: string[];
  seasonal_periods: string[];
  times_skipped: number;
  times_rescheduled: number;
  last_completed: string | null;
  completion_count: number;
  created_at: string;
  updated_at: string;
}

export interface Break {
  type: BreakType;
  duration_minutes: number;
  reason: string;
  suggested_time: string;
  flexibility: 'STRICT' | 'SUGGESTED' | 'FLEXIBLE';
}

export interface ScheduleSlot {
  start_time: string;
  end_time: string;
  task: Task | Break;
  is_break: boolean;
  break_type?: BreakType;
}

export interface Schedule {
  date: string;
  slots: ScheduleSlot[];
  total_minutes: number;
  energy_points: number;
  breaks_recommended: Break[];
  warnings: Warning[];
}

export interface Warning {
  type: 'energy' | 'pattern' | 'overwhelm' | 'general';
  message: string;
  severity: 'info' | 'warning' | 'critical';
  action?: string;
}

export interface EnergyAnalysis {
  total_energy_needed: number;
  sustainability_percentage: number;
  sustainability_level: SustainabilityLevel;
  warnings: string[];
  recommendations: string[];
  daily_breakdown: {
    date: string;
    energy: number;
    capacity_used: string;
    is_sustainable: boolean;
  }[];
}

export interface OverwhelmAnalysis {
  level: OverwhelmLevel;
  message: string;
  red_flags: {
    type: string;
    tasks_affected: Task[];
    severity: 'HIGH' | 'MEDIUM';
    action: string;
  }[];
  yellow_flags: {
    type: string;
    details: string;
    warning: string;
  }[];
  task_risks: {
    task_id: string;
    avoidance_risk_score: number;
    why: string;
  }[];
}
