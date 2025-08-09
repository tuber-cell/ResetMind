import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Calendar, Save, BookOpen, Heart } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface JournalEntry {
  date: string;
  triggers: string;
  response: string;
  gratitude: string;
  whyQuitting: string;
  healthyHabit: string;
}

const journalPrompts = [
  {
    key: 'triggers',
    label: 'What triggered me today?',
    placeholder: 'Stress, certain websites, emotions, situations...',
    icon: '⚠️'
  },
  {
    key: 'response',
    label: 'How did I respond?',
    placeholder: 'Did I resist? What helped me stay strong?',
    icon: '💪'
  },
  {
    key: 'gratitude',
    label: 'What am I grateful for?',
    placeholder: 'Three things that brought joy or peace today...',
    icon: '🙏'
  },
  {
    key: 'whyQuitting',
    label: 'Why am I quitting?',
    placeholder: 'My deeper motivation, what I want to gain...',
    icon: '🎯'
  },
  {
    key: 'healthyHabit',
    label: 'What healthy habit did I practice today?',
    placeholder: 'Exercise, meditation, reading, connecting with others...',
    icon: '🌱'
  }
];

const DailyJournal = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    date: new Date().toISOString().split('T')[0],
    triggers: '',
    response: '',
    gratitude: '',
    whyQuitting: '',
    healthyHabit: ''
  });
  
  const [savedEntries, setSavedEntries] = useState<JournalEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    // Load saved entries
    const entries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
    setSavedEntries(entries);
    
    // Load entry for selected date
    const existingEntry = entries.find((entry: JournalEntry) => entry.date === selectedDate);
    if (existingEntry) {
      setCurrentEntry(existingEntry);
    } else {
      setCurrentEntry({
        date: selectedDate,
        triggers: '',
        response: '',
        gratitude: '',
        whyQuitting: '',
        healthyHabit: ''
      });
    }
  }, [selectedDate]);

  const handleInputChange = (key: keyof JournalEntry, value: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const saveEntry = () => {
    const entries = [...savedEntries];
    const existingIndex = entries.findIndex(entry => entry.date === currentEntry.date);
    
    if (existingIndex >= 0) {
      entries[existingIndex] = currentEntry;
    } else {
      entries.push(currentEntry);
    }
    
    entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    localStorage.setItem('journalEntries', JSON.stringify(entries));
    setSavedEntries(entries);
    
    toast({
      title: "Entry Saved 📝",
      description: "Your reflections have been saved safely.",
      variant: "default"
    });
  };

  const getEntryCount = () => {
    return savedEntries.length;
  };

  const getStreakDays = () => {
    if (savedEntries.length === 0) return 0;
    
    const today = new Date();
    let streak = 0;
    
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateString = checkDate.toISOString().split('T')[0];
      
      if (savedEntries.some(entry => entry.date === dateString)) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  return (
    <div className="max-w-4xl mx-auto p-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Daily Journal
        </h1>
        <p className="text-muted-foreground">
          Reflect, learn, and grow stronger each day
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card className="text-center hover:shadow-lg transition-shadow">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-healing">{getEntryCount()}</div>
            <p className="text-sm text-muted-foreground">Total Entries</p>
          </CardContent>
        </Card>
        
        <Card className="text-center hover:shadow-lg transition-shadow">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-success">{getStreakDays()}</div>
            <p className="text-sm text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
        
        <Card className="text-center hover:shadow-lg transition-shadow">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-warning">
              {selectedDate === new Date().toISOString().split('T')[0] ? 'Today' : 'Past'}
            </div>
            <p className="text-sm text-muted-foreground">Entry Type</p>
          </CardContent>
        </Card>
      </div>

      {/* Date Selector */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-healing" />
            Select Date
          </CardTitle>
        </CardHeader>
        <CardContent>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full p-2 border border-border rounded-md bg-background text-foreground"
            max={new Date().toISOString().split('T')[0]}
          />
        </CardContent>
      </Card>

      {/* Journal Prompts */}
      <div className="space-y-6 mb-8">
        {journalPrompts.map((prompt, index) => (
          <Card key={prompt.key} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-2xl">{prompt.icon}</span>
                {prompt.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={currentEntry[prompt.key as keyof JournalEntry]}
                onChange={(e) => handleInputChange(prompt.key as keyof JournalEntry, e.target.value)}
                placeholder={prompt.placeholder}
                className="min-h-[100px] resize-none"
                rows={4}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Save Button */}
      <div className="flex justify-center mb-8">
        <Button 
          onClick={saveEntry} 
          size="lg" 
          variant="healing"
          className="px-8"
        >
          <Save className="h-5 w-5 mr-2" />
          Save Entry
        </Button>
      </div>

      {/* Recent Entries */}
      {savedEntries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-healing" />
              Recent Entries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {savedEntries.slice(0, 5).map((entry, index) => (
                <div 
                  key={entry.date}
                  className="flex items-center justify-between p-3 bg-gentle rounded-lg hover:bg-gentle/80 transition-colors cursor-pointer"
                  onClick={() => setSelectedDate(entry.date)}
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {new Date(entry.date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {entry.gratitude ? entry.gratitude.substring(0, 60) + '...' : 'Tap to view entry'}
                    </p>
                  </div>
                  <Heart className="h-4 w-4 text-healing" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Inspiration */}
      <Card className="mt-8 bg-gradient-to-r from-healing/10 to-calm/10 border-healing/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            The Power of Reflection
          </h3>
          <p className="text-muted-foreground">
            Every entry is a step toward self-awareness. By understanding your patterns, 
            you gain the power to change them.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DailyJournal;