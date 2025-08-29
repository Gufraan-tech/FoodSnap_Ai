import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { FoodAnalysisCard } from "@/components/food-analysis-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Save, Edit } from "lucide-react"
import { saveMeal } from "@/lib/meal-storage"
import { calculateTotalCalories } from "@/lib/food-recognition"
import { useToast } from "@/hooks/use-toast"

interface FoodItem {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  confidence: number
}

export default function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const { toast } = useToast()
  
  const [foodItems, setFoodItems] = useState<FoodItem[]>([])
  const [imageUrl, setImageUrl] = useState<string>("")
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (location.state) {
      const { foodItems: items, imageUrl: url } = location.state
      setFoodItems(items || [])
      setImageUrl(url || "")
    } else {
      // Redirect back to home if no data
      navigate('/')
    }
  }, [location.state, navigate])

  const totalCalories = calculateTotalCalories(foodItems)

  const handleSaveMeal = async () => {
    if (foodItems.length === 0) {
      toast({
        title: "No Food Items",
        description: "Cannot save meal without recognized food items.",
        variant: "destructive"
      })
      return
    }

    setIsSaving(true)
    
    try {
      saveMeal({
        timestamp: Date.now(),
        foodItems,
        totalCalories,
        imageUrl
      })
      
      toast({
        title: "Meal Saved!",
        description: `Added ${totalCalories} calories to your daily log.`,
        variant: "default"
      })
      
      // Navigate back to home
      navigate('/')
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Unable to save meal. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleBackToHome = () => {
    navigate('/')
  }

  if (foodItems.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center p-6">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            No Results Found
          </h2>
          <p className="text-muted-foreground mb-4">
            Unable to analyze the image. Please try again.
          </p>
          <Button onClick={handleBackToHome}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary px-6 py-4">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBackToHome}
            className="text-primary-foreground hover:bg-primary-foreground/20"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-lg font-semibold text-primary-foreground">
            Food Analysis
          </h1>
          <div className="w-16" /> {/* Spacer for center alignment */}
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Analysis Results */}
        <FoodAnalysisCard
          foodItems={foodItems}
          totalCalories={totalCalories}
          imageUrl={imageUrl}
        />

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleSaveMeal}
            disabled={isSaving}
            className="w-full bg-gradient-primary shadow-glow border-0 py-6"
          >
            <Save className="mr-2 h-5 w-5" />
            {isSaving ? "Saving..." : "Save to Daily Log"}
          </Button>
          
          <Button
            variant="outline"
            onClick={() => {
              toast({
                title: "Coming Soon",
                description: "Manual editing will be available in the next update.",
              })
            }}
            className="w-full"
          >
            <Edit className="mr-2 h-4 w-4" />
            Edit Portions
          </Button>
        </div>

        {/* Tips */}
        <div className="bg-food-accent p-4 rounded-lg">
          <h3 className="font-medium text-foreground mb-2">Tips for Better Recognition</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Take photos in good lighting</li>
            <li>• Keep food items clearly visible</li>
            <li>• Avoid cluttered backgrounds</li>
            <li>• Position camera directly above the plate</li>
          </ul>
        </div>
      </div>
    </div>
  )
}