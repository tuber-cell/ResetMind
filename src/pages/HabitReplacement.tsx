import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Target, Plus, Check, X, Zap } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Habit {
  id: string;
  name: string;
  emoji: string;
  isCustom: boolean;
  completedDates: string[];
}

const suggestedHabits = [
  { name: 'Morning Workout', emoji: '💪' },
  { name: 'Meditation', emoji: '🧘' },
  { name: 'Reading', emoji: '📚' },
  { name: 'Cold Shower', emoji: '🚿' },
  { name: 'Journal Writing', emoji: '✍️' },
  { name: 'Learn New Skill', emoji: '🎯' },
  { name: 'Call Family/Friends', emoji: '📞' },
  { name: 'Creative Project', emoji: '🎨' },
  { name: 'Nature Walk', emoji: '🌳' },
  { name: 'Cooking Healthy Meal', emoji: '🥗' },
  { name: 'Playing Instrument', emoji: '🎸' },
  { name: 'Volunteer Work', emoji: '🤝' }
];

const HabitReplacement = () => {
  const [userHabits, setUserHabits] = useState<Habit[]>([]);
  const [customHabitName, setCustomHabitName] = useState('');
  const [todayDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem('userHabits') || '[]');
    setUserHabits(savedHabits);
  }, []);

  const saveHabits = (habits: Habit[]) => {
    localStorage.setItem('userHabits', JSON.stringify(habits));
    setUserHabits(habits);
  };

  const addSuggestedHabit = (habitName: string, emoji: string) => {
    if (userHabits.length >= 5) {
      toast({
        title: "Limit Reached",
        description: "Focus on 5 habits max for better success!",
        variant: "destructive"
      });
      return;
    }

    const newHabit: Habit = {
      id: Date.now().toString(),
      name: habitName,
      emoji: emoji,
      isCustom: false,
      completedDates: []
    };

    const updatedHabits = [...userHabits, newHabit];
    saveHabits(updatedHabits);
    
    toast({
      title: "Habit Added! 🎉",
      description: `${emoji} ${habitName} is now part of your routine.`,
      variant: "default"
    });
  };

  const addCustomHabit = () => {
    if (!customHabitName.trim()) return;
    
    if (userHabits.length >= 5) {
      toast({
        title: "Limit Reached",
        description: "Focus on 5 habits max for better success!",
        variant: "destructive"
      });
      return;
    }

    const newHabit: Habit = {
      id: Date.now().toString(),
      name: customHabitName,
      emoji: '⭐',
      isCustom: true,
      completedDates: []
    };

    const updatedHabits = [...userHabits, newHabit];
    saveHabits(updatedHabits);
    setCustomHabitName('');
    
    toast({
      title: "Custom Habit Added! ⭐",
      description: `${customHabitName} is now part of your routine.`,
      variant: "default"
    });
  };

  const removeHabit = (habitId: string) => {
    const updatedHabits = userHabits.filter(h => h.id !== habitId);
    saveHabits(updatedHabits);
    
    toast({
      title: "Habit Removed",
      description: "Focus on the habits that truly matter to you.",
      variant: "default"
    });
  };

  const toggleHabitCompletion = (habitId: string) => {
    const updatedHabits = userHabits.map(habit => {
      if (habit.id === habitId) {
        const isCompleted = habit.completedDates.includes(todayDate);
        
        if (isCompleted) {
          return {
            ...habit,
            completedDates: habit.completedDates.filter(date => date !== todayDate)
          };
        } else {
          return {
            ...habit,
            completedDates: [...habit.completedDates, todayDate]
          };
        }
      }
      return habit;
    });

    saveHabits(updatedHabits);
    
    const habit = userHabits.find(h => h.id === habitId);
    const wasCompleted = habit?.completedDates.includes(todayDate);
    
    if (!wasCompleted) {
      toast({
        title: "Great Job! 🌟",
        description: `${habit?.emoji} ${habit?.name} completed for today!`,
        variant: "default"
      });
    }
  };

  const getTodayCompletionRate = () => {
    if (userHabits.length === 0) return 0;
    const completed = userHabits.filter(habit => 
      habit.completedDates.includes(todayDate)
    ).length;
    return Math.round((completed / userHabits.length) * 100);
  };

  const getWeekStreak = (habit: Habit) => {
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateString = checkDate.toISOString().split('T')[0];
      
      if (habit.completedDates.includes(dateString)) {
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
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center justify-center gap-3">
          <Target className="h-8 w-8 text-healing" />
          Habit Replacement
        </h1>
        <p className="text-xl text-muted-foreground mb-4">
          Porn took your time. Let's take it back.
        </p>
        <div className="bg-healing/10 border border-healing/20 rounded-lg p-4 max-w-2xl mx-auto">
          <p className="text-lg text-healing">
            Build the life you want, one habit at a time.
          </p>
        </div>
      </div>

      {/* Today's Progress */}
      <Card className="mb-8 border-2 border-healing/20 bg-gradient-to-br from-card to-gentle/30">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <Zap className="h-6 w-6 text-warning" />
            Today's Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="text-4xl md:text-6xl font-bold text-healing mb-2">
            {getTodayCompletionRate()}%
          </div>
          <p className="text-muted-foreground">
            {userHabits.filter(h => h.completedDates.includes(todayDate)).length} of {userHabits.length} habits completed
          </p>
        </CardContent>
      </Card>

      {/* User's Habits */}
      {userHabits.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Your Daily Habits</h2>
          <div className="grid gap-4">
            {userHabits.map((habit) => {
              const isCompleted = habit.completedDates.includes(todayDate);
              const weekStreak = getWeekStreak(habit);
              
              return (
                <Card key={habit.id} className={`transition-all hover:shadow-lg ${isCompleted ? 'bg-success/10 border-success/20' : ''}`}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Checkbox 
                        checked={isCompleted}
                        onCheckedChange={() => toggleHabitCompletion(habit.id)}
                        className="h-5 w-5"
                      />
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{habit.emoji}</span>
                        <div>
                          <p className={`font-medium ${isCompleted ? 'text-success line-through' : 'text-foreground'}`}>
                            {habit.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {weekStreak} day streak this week
                          </p>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeHabit(habit.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Custom Habit */}
      {userHabits.length < 5 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-healing" />
              Add Custom Habit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                value={customHabitName}
                onChange={(e) => setCustomHabitName(e.target.value)}
                placeholder="Enter your custom habit..."
                onKeyDown={(e) => e.key === 'Enter' && addCustomHabit()}
                className="flex-1"
              />
              <Button onClick={addCustomHabit} variant="healing">
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Suggested Habits */}
      {userHabits.length < 5 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Suggested Habits</h2>
          <p className="text-muted-foreground mb-6">
            Choose up to {5 - userHabits.length} more habit{5 - userHabits.length !== 1 ? 's' : ''} to add to your routine:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {suggestedHabits
              .filter(suggested => !userHabits.some(user => user.name === suggested.name))
              .map((habit, index) => (
                <Button
                  key={index}
                  variant="gentle"
                  className="p-4 h-auto justify-start text-left"
                  onClick={() => addSuggestedHabit(habit.name, habit.emoji)}
                >
                  <span className="text-2xl mr-3">{habit.emoji}</span>
                  <span>{habit.name}</span>
                </Button>
              ))}
          </div>
        </div>
      )}

      {/* Motivation */}
      <Card className="bg-gradient-to-r from-healing/10 to-calm/10 border-healing/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Small Steps, Big Changes
          </h3>
          <p className="text-muted-foreground">
            Every healthy habit you build is a victory over the old patterns. 
            You're not just avoiding something negative - you're creating something beautiful.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default HabitReplacement;