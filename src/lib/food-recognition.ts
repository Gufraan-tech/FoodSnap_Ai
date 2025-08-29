// Mock food recognition service
// In a real app, this would use @huggingface/transformers or a custom ML model

interface FoodItem {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  confidence: number
}

// Mock Indian food database
const INDIAN_FOOD_DB: Record<string, Omit<FoodItem, 'confidence'>> = {
  'dal': { name: 'Dal (Lentils)', calories: 120, protein: 8, carbs: 20, fat: 1 },
  'roti': { name: 'Roti/Chapati', calories: 80, protein: 3, carbs: 15, fat: 1 },
  'rice': { name: 'Rice', calories: 150, protein: 3, carbs: 30, fat: 0.5 },
  'biryani': { name: 'Biryani', calories: 300, protein: 15, carbs: 45, fat: 8 },
  'dosa': { name: 'Dosa', calories: 200, protein: 6, carbs: 35, fat: 4 },
  'idli': { name: 'Idli', calories: 60, protein: 2, carbs: 12, fat: 0.5 },
  'samosa': { name: 'Samosa', calories: 150, protein: 4, carbs: 18, fat: 8 },
  'curry': { name: 'Curry', calories: 180, protein: 12, carbs: 15, fat: 8 },
  'sabzi': { name: 'Sabzi (Vegetables)', calories: 80, protein: 3, carbs: 12, fat: 3 },
  'paneer': { name: 'Paneer Dish', calories: 250, protein: 18, carbs: 8, fat: 15 }
}

// Mock recognition function
export async function recognizeFood(imageFile: File): Promise<FoodItem[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Mock recognition - randomly select 1-3 food items
  const foodKeys = Object.keys(INDIAN_FOOD_DB)
  const numItems = Math.floor(Math.random() * 3) + 1
  const selectedFoods = []
  
  for (let i = 0; i < numItems; i++) {
    const randomKey = foodKeys[Math.floor(Math.random() * foodKeys.length)]
    const food = INDIAN_FOOD_DB[randomKey]
    
    // Add some randomness to portions and confidence
    const portionMultiplier = 0.5 + Math.random() * 1.5 // 0.5x to 2x portion
    const confidence = 0.7 + Math.random() * 0.3 // 70-100% confidence
    
    selectedFoods.push({
      ...food,
      calories: Math.round(food.calories * portionMultiplier),
      protein: Math.round(food.protein * portionMultiplier * 10) / 10,
      carbs: Math.round(food.carbs * portionMultiplier * 10) / 10,
      fat: Math.round(food.fat * portionMultiplier * 10) / 10,
      confidence: Math.round(confidence * 100) / 100
    })
  }
  
  return selectedFoods
}

export function calculateTotalCalories(foodItems: FoodItem[]): number {
  return foodItems.reduce((total, item) => total + item.calories, 0)
}