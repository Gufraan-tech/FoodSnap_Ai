import { useState, useEffect } from "react"
import { CameraButton } from "@/components/ui/camera-button"
import { DailySummary } from "@/components/daily-summary"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Utensils, Clock, Trash2 } from "lucide-react"
import { getTodaysStats, getDailyGoal, deleteMeal } from "@/lib/meal-storage"
import { recognizeFood } from "@/lib/food-recognition"
import { useNavigate } from "react-router-dom"
import { useToast } from "@/hooks/use-toast"
import heroImage from "@/assets/hero-image.jpg"

export default function Home() {
  const [dailyStats, setDailyStats] = useState(getTodaysStats())
  const [dailyGoal] = useState(getDailyGoal())
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const navigate = useNavigate()
  const { toast } = useToast()

  const refreshStats = () => {
    setDailyStats(getTodaysStats())
  }

  useEffect(() => {
    refreshStats()
  }, [])

  const handlePhotoCapture = async (file: File) => {
    setIsAnalyzing(true)
    
    try {
      const imageUrl = URL.createObjectURL(file)
      const recognizedFoods = await recognizeFood(file)
      
      // Navigate to results page with data
      navigate('/results', { 
        state: { 
          foodItems: recognizedFoods, 
          imageUrl,
          file 
        } 
      })
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Unable to analyze the image. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleDeleteMeal = (mealId: string) => {
    deleteMeal(mealId)
    refreshStats()
    toast({
      title: "Meal Deleted",
      description: "The meal has been removed from your log."
    })
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-primary overflow-hidden">
        <img 
          src={heroImage} 
          alt="FoodSnap AI Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-primary/80" />
        
        <div className="relative h-full flex flex-col justify-center px-6 text-center">
          <h1 className="text-3xl font-bold text-primary-foreground mb-2">
            FoodSnap AI
          </h1>
          <p className="text-primary-foreground/90 text-lg">
            Track calories with just a photo
          </p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Camera Actions */}
        <Card className="bg-gradient-card shadow-medium border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-foreground">
              Start Tracking
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <CameraButton 
              onCapture={handlePhotoCapture}
              variant="camera"
              className={isAnalyzing ? "opacity-50 pointer-events-none" : ""}
            />
            <CameraButton 
              onCapture={handlePhotoCapture}
              variant="upload"
              className={isAnalyzing ? "opacity-50 pointer-events-none" : ""}
            />
            {isAnalyzing && (
              <div className="text-center text-sm text-muted-foreground animate-pulse">
                Analyzing your food...
              </div>
            )}
          </CardContent>
        </Card>

        {/* Daily Summary */}
        <DailySummary
          consumed={dailyStats.totalCalories}
          goal={dailyGoal}
          protein={dailyStats.totalProtein}
          carbs={dailyStats.totalCarbs}
          fat={dailyStats.totalFat}
          date={new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric' 
          })}
        />

        {/* Today's Meals */}
        {dailyStats.meals.length > 0 && (
          <Card className="bg-gradient-card shadow-medium border-0">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Utensils className="h-5 w-5 text-primary" />
                Today's Meals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {dailyStats.meals.map((meal) => (
                <div 
                  key={meal.id}
                  className="flex items-center justify-between p-3 bg-food-accent rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {formatTime(meal.timestamp)}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-foreground">
                      {meal.foodItems.map(item => item.name).join(', ')}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-success text-success-foreground">
                      {meal.totalCalories} cal
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteMeal(meal.id)}
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}