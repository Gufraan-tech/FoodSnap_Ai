import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Utensils, Zap, Apple } from "lucide-react"

interface FoodItem {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  confidence: number
}

interface FoodAnalysisCardProps {
  foodItems: FoodItem[]
  totalCalories: number
  imageUrl?: string
}

export function FoodAnalysisCard({ foodItems, totalCalories, imageUrl }: FoodAnalysisCardProps) {
  return (
    <Card className="w-full bg-gradient-card shadow-medium border-0">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Utensils className="h-5 w-5 text-primary" />
            Food Analysis
          </CardTitle>
          <Badge variant="secondary" className="bg-success text-success-foreground">
            <Zap className="h-3 w-3 mr-1" />
            {totalCalories} cal
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {imageUrl && (
          <div className="rounded-lg overflow-hidden shadow-soft">
            <img 
              src={imageUrl} 
              alt="Analyzed food" 
              className="w-full h-32 object-cover"
            />
          </div>
        )}
        
        <div className="space-y-3">
          {foodItems.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Apple className="h-4 w-4 text-food-primary" />
                  <span className="font-medium text-foreground">{item.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {Math.round(item.confidence * 100)}%
                  </Badge>
                </div>
                <span className="text-sm font-semibold text-primary">
                  {item.calories} cal
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                <div className="text-center py-1 px-2 bg-food-accent rounded">
                  <div className="font-medium text-foreground">{item.protein}g</div>
                  <div>Protein</div>
                </div>
                <div className="text-center py-1 px-2 bg-food-accent rounded">
                  <div className="font-medium text-foreground">{item.carbs}g</div>
                  <div>Carbs</div>
                </div>
                <div className="text-center py-1 px-2 bg-food-accent rounded">
                  <div className="font-medium text-foreground">{item.fat}g</div>
                  <div>Fat</div>
                </div>
              </div>
              
              {index < foodItems.length - 1 && <Separator className="my-2" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}