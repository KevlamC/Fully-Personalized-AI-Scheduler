import { ReactNode } from 'react';
import { MessageSquare, Calendar, BarChart3, Settings, Zap, Coffee, AlertTriangle } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  stats: {
    totalTasks: number;
    totalTime: string;
    energyLevel: number;
    breaksRecommended: number;
    warnings: number;
  };
}

export function Layout({ children, currentPage, onPageChange, stats }: LayoutProps) {
  const navItems = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AI Task Scheduler</h1>
                <p className="text-xs text-gray-500">Psychologically-aware planning</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-1.5">
                  <span className="text-gray-600">Tasks:</span>
                  <span className="font-semibold text-gray-900">{stats.totalTasks}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-semibold text-gray-900">{stats.totalTime}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Zap className="w-4 h-4 text-blue-600" />
                  <span className="font-semibold text-gray-900">{stats.energyLevel}%</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Coffee className="w-4 h-4 text-amber-600" />
                  <span className="font-semibold text-gray-900">{stats.breaksRecommended}</span>
                </div>
                {stats.warnings > 0 && (
                  <div className="flex items-center space-x-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span className="font-semibold text-amber-700">{stats.warnings}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex space-x-1 py-2 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
