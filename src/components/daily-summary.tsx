import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, TrendingUp, Calendar } from "lucide-react"

interface DailySummaryProps {
  consumed: number
  goal: number
  protein: number
  carbs: number
  fat: number
  date?: string
}

export function DailySummary({ consumed, goal, protein, carbs, fat, date }: DailySummaryProps) {
  const progressPercentage = Math.min((consumed / goal) * 100, 100)
  const remaining = Math.max(goal - consumed, 0)
  
  return (
    <Card className="w-full bg-gradient-card shadow-medium border-0">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span className="text-foreground">Daily Summary</span>
          </div>
          {date && (
            <Badge variant="outline" className="text-xs">
              {date}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Calorie Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <span className="font-medium text-foreground">Calories</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-primary">{consumed}</div>
              <div className="text-xs text-muted-foreground">of {goal}</div>
            </div>
          </div>
          
          <Progress value={progressPercentage} className="h-3" />
          
          <div className="flex justify-between text-sm">
            <span className="text-success flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              Consumed: {consumed} cal
            </span>
            <span className="text-muted-foreground">
              Remaining: {remaining} cal
            </span>
          </div>
        </div>
        
        {/* Macros Breakdown */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Macronutrients</h4>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-gradient-primary rounded-lg shadow-soft">
              <div className="text-lg font-bold text-primary-foreground">{protein}g</div>
              <div className="text-xs text-primary-foreground/80">Protein</div>
            </div>
            
            <div className="text-center p-3 bg-gradient-secondary rounded-lg shadow-soft">
              <div className="text-lg font-bold text-secondary-foreground">{carbs}g</div>
              <div className="text-xs text-secondary-foreground/80">Carbs</div>
            </div>
            
            <div className="text-center p-3 bg-food-accent rounded-lg shadow-soft">
              <div className="text-lg font-bold text-accent-foreground">{fat}g</div>
              <div className="text-xs text-accent-foreground/80">Fat</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}