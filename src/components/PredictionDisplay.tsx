import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Trophy, TrendingUp, Minus } from 'lucide-react';

interface PredictionResult {
  outcome: string;
  probabilities: {
    Win: number;
    Draw: number;
    Loss: number;
  };
}

interface PredictionDisplayProps {
  result: PredictionResult | null;
  homeTeam: string;
  awayTeam: string;
}

export const PredictionDisplay = ({ result, homeTeam, awayTeam }: PredictionDisplayProps) => {
  if (!result) return null;

  const getOutcomeIcon = (outcome: string) => {
    switch (outcome) {
      case 'Win':
        return <Trophy className="w-8 h-8" />;
      case 'Loss':
        return <TrendingUp className="w-8 h-8 rotate-180" />;
      default:
        return <Minus className="w-8 h-8" />;
    }
  };

  const getOutcomeColor = (outcome: string) => {
    switch (outcome) {
      case 'Win':
        return 'text-primary';
      case 'Loss':
        return 'text-destructive';
      default:
        return 'text-[hsl(45,100%,51%)]';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="w-full"
    >
      <Card className="p-8 bg-gradient-to-br from-card via-card/95 to-card/90 border-2 border-primary/30 shadow-2xl">
        <div className="text-center mb-6">
          <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Match Prediction
          </h2>
          <p className="text-muted-foreground text-xl font-medium">
            {homeTeam} vs {awayTeam}
          </p>
        </div>

        <div className={`flex items-center justify-center gap-4 mb-6 ${getOutcomeColor(result.outcome)}`}>
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="glow-effect"
          >
            {getOutcomeIcon(result.outcome)}
          </motion.div>
          <h3 className="text-4xl font-bold">{result.outcome}</h3>
        </div>

        {/* Clear prediction statement */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-8 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border-2 border-primary/20 shadow-lg"
        >
          <h4 className="text-2xl font-bold text-foreground mb-3">
            {result.outcome === 'Win' && `🎯 ${homeTeam} may win this match`}
            {result.outcome === 'Loss' && `⚠️ ${homeTeam} may lose this match`}
            {result.outcome === 'Draw' && `🤝 This match may end in a draw`}
          </h4>
          <p className="text-muted-foreground text-lg">
            {result.outcome === 'Win' && `${homeTeam} has a ${(result.probabilities.Win * 100).toFixed(1)}% chance of winning`}
            {result.outcome === 'Loss' && `${awayTeam} has a ${(result.probabilities.Loss * 100).toFixed(1)}% chance of winning`}
            {result.outcome === 'Draw' && `There's a ${(result.probabilities.Draw * 100).toFixed(1)}% chance of a draw`}
          </p>
        </motion.div>

        <div className="space-y-4">
          <ProbabilityBar label="Win" probability={result.probabilities.Win} color="hsl(var(--primary))" />
          <ProbabilityBar label="Draw" probability={result.probabilities.Draw} color="hsl(45, 100%, 51%)" />
          <ProbabilityBar label="Loss" probability={result.probabilities.Loss} color="hsl(var(--destructive))" />
        </div>
      </Card>
    </motion.div>
  );
};

const ProbabilityBar = ({ label, probability, color }: { label: string; probability: number; color: string }) => {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="font-semibold text-foreground">{label}</span>
        <span className="font-bold text-foreground">{(probability * 100).toFixed(1)}%</span>
      </div>
      <div className="h-4 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${probability * 100}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
        />
      </div>
    </div>
  );
};
