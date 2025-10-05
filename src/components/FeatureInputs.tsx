import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

export interface FeatureValues {
  last5AvgGoals: number;
  last5WinRate: number;
  rollingAvgGoals: number;
  rollingAvgPossession: number;
  rollingAvgShots: number;
  rollingAvgShotsOnTarget: number;
  rollingAvgPassAccuracy: number;
  seasonForm: number;
}

interface FeatureInputsProps {
  values: FeatureValues;
  onChange: (values: FeatureValues) => void;
}

export const FeatureInputs = ({ values, onChange }: FeatureInputsProps) => {
  const updateValue = (key: keyof FeatureValues, value: number) => {
    onChange({ ...values, [key]: value });
  };

  const features = [
    { key: 'last5AvgGoals' as const, label: 'Last 5 Games Avg Goals', min: 0, max: 5, step: 0.1 },
    { key: 'last5WinRate' as const, label: 'Last 5 Games Win Rate', min: 0, max: 100, step: 1 },
    { key: 'rollingAvgGoals' as const, label: 'Rolling Avg Goals', min: 0, max: 5, step: 0.1 },
    { key: 'rollingAvgPossession' as const, label: 'Rolling Avg Possession %', min: 30, max: 80, step: 1 },
    { key: 'rollingAvgShots' as const, label: 'Rolling Avg Shots', min: 5, max: 30, step: 1 },
    { key: 'rollingAvgShotsOnTarget' as const, label: 'Rolling Avg Shots on Target', min: 2, max: 15, step: 1 },
    { key: 'rollingAvgPassAccuracy' as const, label: 'Rolling Avg Pass Accuracy %', min: 60, max: 95, step: 1 },
    { key: 'seasonForm' as const, label: 'Season Form Rating', min: 0, max: 10, step: 0.1 },
  ];

  return (
    <Card className="p-6 bg-card/80 backdrop-blur-sm border-2 border-primary/20">
      <h3 className="text-2xl font-bold mb-6 text-gradient">Pre-Match Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="space-y-2"
          >
            <div className="flex justify-between items-center">
              <Label className="text-sm font-semibold text-foreground">{feature.label}</Label>
              <span className="text-sm font-bold text-primary">{values[feature.key].toFixed(1)}</span>
            </div>
            <Slider
              value={[values[feature.key]]}
              onValueChange={([value]) => updateValue(feature.key, value)}
              min={feature.min}
              max={feature.max}
              step={feature.step}
              className="w-full"
            />
          </motion.div>
        ))}
      </div>
    </Card>
  );
};
