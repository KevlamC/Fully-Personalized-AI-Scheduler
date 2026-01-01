import { useState } from 'react';
import { Layout } from './components/Layout';
import { ChatPage } from './pages/ChatPage';
import { CalendarPage } from './pages/CalendarPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { SettingsPage } from './pages/SettingsPage';
import { mockTasks, mockEnergyAnalysis, mockOverwhelmAnalysis } from './lib/mockData';

function App() {
  const [currentPage, setCurrentPage] = useState('chat');
  const [tasks] = useState(mockTasks);

  const totalTime = tasks.reduce((sum, task) => sum + task.duration, 0);
  const hours = Math.floor(totalTime / 60);
  const minutes = totalTime % 60;
  const timeString = `${hours}h ${minutes}m`;

  const stats = {
    totalTasks: tasks.length,
    totalTime: timeString,
    energyLevel: mockEnergyAnalysis.sustainability_percentage,
    breaksRecommended: 3,
    warnings: mockOverwhelmAnalysis.yellow_flags.length
  };

  return (
    <Layout
      currentPage={currentPage}
      onPageChange={setCurrentPage}
      stats={stats}
    >
      {currentPage === 'chat' && (
        <ChatPage
          tasks={tasks}
          energyLevel={stats.energyLevel}
          breaksRecommended={stats.breaksRecommended}
          warnings={stats.warnings}
        />
      )}
      {currentPage === 'calendar' && <CalendarPage tasks={tasks} />}
      {currentPage === 'analysis' && (
        <AnalysisPage
          tasks={tasks}
          energyAnalysis={mockEnergyAnalysis}
          overwhelmAnalysis={mockOverwhelmAnalysis}
        />
      )}
      {currentPage === 'settings' && <SettingsPage tasks={tasks} />}
    </Layout>
  );
}

export default App;
