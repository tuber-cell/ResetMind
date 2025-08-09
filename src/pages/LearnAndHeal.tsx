import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookHeart, Brain, Target, RefreshCw, Calendar, Award } from 'lucide-react';

const educationalCards = [
  {
    id: 'dopamine-science',
    title: 'The Science of Porn and Dopamine',
    icon: Brain,
    category: 'Science',
    readTime: '5 min',
    content: `Pornography hijacks your brain's reward system by flooding it with unnatural levels of dopamine. This is the same neurotransmitter involved in addiction to drugs, gambling, and other compulsive behaviors.

When you consume porn repeatedly:
• Your dopamine receptors become desensitized
• You need more extreme content to feel the same "high"
• Normal pleasures (relationships, achievements) feel less rewarding
• Your brain gets stuck in cycles of craving and temporary relief

The good news? Your brain is incredibly plastic and can heal. Studies show significant recovery in dopamine sensitivity within 90 days of abstinence.`,
    tags: ['Neuroscience', 'Dopamine', 'Addiction']
  },
  {
    id: 'brain-rewiring',
    title: 'Rewiring the Brain: Neuroplasticity',
    icon: RefreshCw,
    category: 'Recovery',
    readTime: '6 min',
    content: `Neuroplasticity is your superpower - it's your brain's ability to form new neural pathways and change throughout life.

Here's how recovery works:
• Old neural pathways (porn habits) weaken when not used
• New pathways strengthen with healthy behaviors
• The process takes time - be patient with yourself
• Every day of recovery builds stronger "healthy" pathways

Key recovery principles:
1. Consistency matters more than perfection
2. Replace old habits with positive ones
3. Your brain physically changes - scans prove it
4. The discomfort you feel is healing happening

Remember: You're not "broken" - you're rewiring.`,
    tags: ['Neuroplasticity', 'Recovery', 'Healing']
  },
  {
    id: 'relapse-mindset',
    title: 'Relapse Recovery Mindset',
    icon: Target,
    category: 'Mindset',
    readTime: '4 min',
    content: `Relapses aren't failures - they're data points. Here's how to reframe them:

Instead of "I failed again":
• "I learned something about my triggers"
• "I lasted longer than last time"
• "I'm building resilience"

Healthy relapse response:
1. Don't spiral into shame - shame fuels more relapses
2. Analyze what happened without judgment
3. Adjust your strategy based on what you learned
4. Get back on track immediately - don't "start Monday"

The goal isn't perfection - it's progress. Many successful people had multiple relapses before achieving long-term recovery. What matters is that you keep coming back to the fight.`,
    tags: ['Mindset', 'Relapse', 'Resilience']
  },
  {
    id: 'benefits-30',
    title: 'Benefits After 30 Days',
    icon: Calendar,
    category: 'Benefits',
    readTime: '3 min',
    content: `Here's what typically happens after 30 days of recovery:

Physical Benefits:
• Increased energy levels
• Better sleep quality
• Improved skin and physical appearance
• More consistent workout motivation

Mental Benefits:
• Clearer thinking and focus
• Reduced brain fog
• Less anxiety and mood swings
• Increased confidence in social situations

Emotional Benefits:
• More genuine connections with others
• Reduced shame and guilt
• Better emotional regulation
• Increased motivation for real-life goals

Social Benefits:
• More eye contact and presence
• Improved relationships
• Less objectification of others
• Genuine attraction returns

Remember: Everyone's timeline is different, but these changes are real and documented by thousands of people.`,
    tags: ['Benefits', '30-day', 'Recovery']
  },
  {
    id: 'benefits-60',
    title: 'Benefits After 60 Days',
    icon: Calendar,
    category: 'Benefits',
    readTime: '3 min',
    content: `At 60 days, the changes become more profound:

Cognitive Improvements:
• Sharper memory and concentration
• Better decision-making abilities
• Increased creativity and problem-solving
• Clearer life priorities and goals

Relationship Benefits:
• Deeper emotional connections
• Better communication skills
• Reduced social anxiety
• More authentic personality emerges

Personal Growth:
• Stronger self-discipline in all areas
• Better time management
• Increased productivity
• More energy for hobbies and interests

Sexual Health:
• Recovery from porn-induced erectile dysfunction (PIED)
• Return of natural arousal patterns
• Increased sensitivity and connection during intimacy
• Better appreciation for real relationships

You're not just quitting porn - you're reclaiming your full potential as a human being.`,
    tags: ['Benefits', '60-day', 'Relationships']
  },
  {
    id: 'benefits-90',
    title: 'Benefits After 90 Days',
    icon: Award,
    category: 'Benefits',
    readTime: '4 min',
    content: `90 days is often considered the "reboot" milestone - here's why:

Neurological Changes:
• Significant dopamine receptor recovery
• New neural pathways well-established
• Reduced cravings and urges
• Brain structure measurably different on scans

Life Transformation:
• Completely different person from day 1
• New habits firmly established
• Old triggers have much less power
• Natural confidence and charisma

Long-term Perspective:
• Clear vision for your future
• Strong sense of self-worth
• Ability to handle stress without escaping
• Deep appreciation for real relationships

Superpowers (commonly reported):
• Increased magnetism and presence
• Better intuition and emotional intelligence
• Stronger leadership qualities
• Ability to inspire others

At 90 days, you've proven to yourself that change is possible. You've built the foundation for a completely different life.`,
    tags: ['Benefits', '90-day', 'Transformation']
  }
];

const LearnAndHeal = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [readCards, setReadCards] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('readCards') || '[]');
  });

  const markAsRead = (cardId: string) => {
    if (!readCards.includes(cardId)) {
      const newReadCards = [...readCards, cardId];
      setReadCards(newReadCards);
      localStorage.setItem('readCards', JSON.stringify(newReadCards));
    }
  };

  const getReadingProgress = () => {
    return Math.round((readCards.length / educationalCards.length) * 100);
  };

  const categories = [...new Set(educationalCards.map(card => card.category))];

  return (
    <div className="max-w-4xl mx-auto p-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center justify-center gap-3">
          <BookHeart className="h-8 w-8 text-healing" />
          Learn & Heal
        </h1>
        <p className="text-xl text-muted-foreground mb-4">
          Understanding your journey with science and compassion
        </p>
        <div className="bg-healing/10 border border-healing/20 rounded-lg p-4 max-w-2xl mx-auto">
          <p className="text-lg text-healing">
            Knowledge is power. Understanding is healing.
          </p>
        </div>
      </div>

      {/* Reading Progress */}
      <Card className="mb-8 border-2 border-healing/20 bg-gradient-to-br from-card to-gentle/30">
        <CardHeader className="text-center">
          <CardTitle className="text-xl flex items-center justify-center gap-2">
            <Brain className="h-5 w-5 text-healing" />
            Reading Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="text-3xl font-bold text-healing mb-2">
            {getReadingProgress()}%
          </div>
          <p className="text-muted-foreground">
            {readCards.length} of {educationalCards.length} articles read
          </p>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        {categories.map(category => (
          <Badge key={category} variant="outline" className="cursor-pointer hover:bg-healing/10">
            {category}
          </Badge>
        ))}
      </div>

      {/* Education Cards */}
      <div className="grid gap-6">
        {educationalCards.map((card) => {
          const Icon = card.icon;
          const isRead = readCards.includes(card.id);
          const isExpanded = selectedCard === card.id;

          return (
            <Card 
              key={card.id} 
              className={`transition-all duration-300 hover:shadow-lg cursor-pointer ${
                isRead ? 'bg-success/5 border-success/20' : 'hover:border-healing/50'
              } ${isExpanded ? 'border-healing border-2' : ''}`}
              onClick={() => {
                if (isExpanded) {
                  setSelectedCard(null);
                } else {
                  setSelectedCard(card.id);
                  markAsRead(card.id);
                }
              }}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isRead ? 'bg-success' : 'bg-gradient-to-br from-healing to-calm'
                    }`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{card.title}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {card.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {card.readTime}
                        </span>
                        {isRead && (
                          <Badge variant="default" className="text-xs bg-success">
                            Read
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              {isExpanded && (
                <CardContent className="pt-0">
                  <div className="prose prose-sm max-w-none text-foreground">
                    {card.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4 last:mb-0 whitespace-pre-line">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-6">
                    {card.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Completion Message */}
      {readCards.length === educationalCards.length && (
        <Card className="mt-8 bg-gradient-to-r from-success/10 to-healing/10 border-success/20">
          <CardContent className="p-6 text-center">
            <Award className="h-12 w-12 text-success mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-success mb-2">
              Knowledge Complete! 🎓
            </h3>
            <p className="text-muted-foreground">
              You've read all available articles. You're now equipped with the knowledge to succeed. 
              Remember: information becomes transformation only through action.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Encouragement */}
      <Card className="mt-8 bg-gradient-to-r from-healing/10 to-calm/10 border-healing/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Education is Empowerment
          </h3>
          <p className="text-muted-foreground">
            Understanding what's happening in your brain removes the mystery and shame. 
            You're not weak or broken - you're a human being reclaiming their natural state.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default LearnAndHeal;