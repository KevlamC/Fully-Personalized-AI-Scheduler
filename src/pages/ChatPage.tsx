import { useState } from 'react';
import { Mic, Square, RotateCcw, Send, Upload, Check, X, Zap, Coffee, AlertTriangle } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { energyColors } from '../lib/colors';
import type { Task } from '../lib/types';

interface ChatPageProps {
  tasks: Task[];
  energyLevel: number;
  breaksRecommended: number;
  warnings: number;
}

export function ChatPage({ tasks, energyLevel, breaksRecommended, warnings }: ChatPageProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [textInput, setTextInput] = useState('');
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'assistant'; content: string; task?: Task }>>([
    {
      type: 'assistant',
      content: 'Hey! Ready to plan your day? Tell me what you need to do, and I\'ll help you schedule it smartly.'
    }
  ]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setTimeout(() => {
      setTranscript('Study for 2 hours then 30 minutes gaming');
    }, 2000);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  const handleConfirmTranscript = () => {
    setMessages([
      ...messages,
      { type: 'user', content: transcript },
      {
        type: 'assistant',
        content: 'Added 2 tasks!',
        task: tasks[0]
      }
    ]);
    setTranscript('');
  };

  const handleTextSubmit = () => {
    if (!textInput.trim()) return;
    setMessages([
      ...messages,
      { type: 'user', content: textInput },
      {
        type: 'assistant',
        content: 'Got it! Let me analyze that for you...'
      }
    ]);
    setTextInput('');
  };

  const getEnergyStatus = () => {
    if (energyLevel <= 60) return { text: 'HEALTHY', color: 'success' as const };
    if (energyLevel <= 80) return { text: 'TIGHT', color: 'warning' as const };
    return { text: 'UNSUSTAINABLE', color: 'danger' as const };
  };

  const energyStatus = getEnergyStatus();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-transparent">
          <div className="flex items-center justify-between">
            <CardTitle>Smart Analysis</CardTitle>
            <Badge variant={energyStatus.color}>{energyStatus.text}</Badge>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs text-blue-600 font-medium">Energy</div>
                <div className="text-lg font-bold text-blue-900">{energyLevel}% capacity</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-lg bg-amber-50 border border-amber-100">
              <div className="w-10 h-10 rounded-lg bg-amber-600 flex items-center justify-center">
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs text-amber-600 font-medium">Breaks</div>
                <div className="text-lg font-bold text-amber-900">{breaksRecommended} recommended</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-lg bg-orange-50 border border-orange-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs text-orange-600 font-medium">Patterns</div>
                <div className="text-lg font-bold text-orange-900">{warnings} yellow flag{warnings !== 1 ? 's' : ''}</div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody className="p-0">
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-md rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  {message.task && (
                    <div className="mt-3 pt-3 border-t border-gray-200 space-y-2">
                      <div className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span className="font-medium text-gray-900">{message.task.title}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <Badge variant="info" size="sm">{message.task.duration}m</Badge>
                        <Badge variant="default" size="sm">{message.task.energy_type}</Badge>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {transcript && (
        <Card className="border-blue-200 bg-blue-50">
          <CardBody>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-medium text-blue-900 mb-1">Transcript</div>
                <div className="text-gray-700">{transcript}</div>
              </div>
              <div className="flex space-x-2 ml-4">
                <Button size="sm" variant="primary" onClick={handleConfirmTranscript}>
                  <Check className="w-4 h-4 mr-1" />
                  Looks good
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setTranscript('')}>
                  <X className="w-4 h-4 mr-1" />
                  Try again
                </Button>
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mic className="w-5 h-5" />
            <span>Voice Input</span>
          </CardTitle>
        </CardHeader>
        <CardBody className="space-y-4">
          <div className="flex items-center justify-center space-x-3">
            {!isRecording ? (
              <Button onClick={handleStartRecording} variant="primary" size="lg">
                <Mic className="w-5 h-5 mr-2" />
                Start Recording
              </Button>
            ) : (
              <>
                <div className="flex items-center space-x-2 text-red-600 animate-pulse">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span className="font-medium">Recording...</span>
                </div>
                <Button onClick={handleStopRecording} variant="danger" size="lg">
                  <Square className="w-5 h-5 mr-2" />
                  Stop
                </Button>
              </>
            )}
            <Button variant="ghost" size="lg" onClick={() => setTranscript('')}>
              <RotateCcw className="w-5 h-5 mr-2" />
              Clear
            </Button>
          </div>

          <div className="text-center text-sm text-gray-500">
            Try: "Study for 2 hours, then 30 mins gaming"
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Send className="w-5 h-5" />
            <span>Text Input</span>
          </CardTitle>
        </CardHeader>
        <CardBody>
          <div className="space-y-3">
            <div className="flex space-x-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit()}
                placeholder="Type your task..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Button onClick={handleTextSubmit} variant="primary">
                <Send className="w-4 h-4 mr-2" />
                Send
              </Button>
            </div>
            <div className="flex items-center justify-center">
              <Button variant="ghost" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload files/images
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
