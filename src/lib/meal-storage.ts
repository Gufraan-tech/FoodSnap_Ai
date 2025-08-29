// Local storage service for meal data
// In a real app, this would use SQLite with Capacitor or a backend API

export interface MealEntry {
  id: string
  timestamp: number
  foodItems: Array<{
    name: string
    calories: number
    protein: number
    carbs: number
    fat: number
    confidence: number
  }>
  totalCalories: number
  imageUrl?: string
}

export interface DailyStats {
  date: string
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  meals: MealEntry[]
}

const STORAGE_KEY = 'foodsnap_meals'
const DAILY_GOAL_KEY = 'foodsnap_daily_goal'

export function saveMeal(meal: Omit<MealEntry, 'id'>): MealEntry {
  const meals = getMeals()
  const newMeal: MealEntry = {
    ...meal,
    id: Date.now().toString()
  }
  
  meals.push(newMeal)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(meals))
  
  return newMeal
}

export function getMeals(): MealEntry[] {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

export function getMealsForDate(date: string): MealEntry[] {
  const meals = getMeals()
  const startOfDay = new Date(date).setHours(0, 0, 0, 0)
  const endOfDay = new Date(date).setHours(23, 59, 59, 999)
  
  return meals.filter(meal => 
    meal.timestamp >= startOfDay && meal.timestamp <= endOfDay
  )
}

export function getTodaysStats(): DailyStats {
  const today = new Date().toISOString().split('T')[0]
  const todaysMeals = getMealsForDate(today)
  
  const totalCalories = todaysMeals.reduce((sum, meal) => sum + meal.totalCalories, 0)
  const totalProtein = todaysMeals.reduce((sum, meal) => 
    sum + meal.foodItems.reduce((mealSum, food) => mealSum + food.protein, 0), 0)
  const totalCarbs = todaysMeals.reduce((sum, meal) => 
    sum + meal.foodItems.reduce((mealSum, food) => mealSum + food.carbs, 0), 0)
  const totalFat = todaysMeals.reduce((sum, meal) => 
    sum + meal.foodItems.reduce((mealSum, food) => mealSum + food.fat, 0), 0)
  
  return {
    date: today,
    totalCalories: Math.round(totalCalories),
    totalProtein: Math.round(totalProtein * 10) / 10,
    totalCarbs: Math.round(totalCarbs * 10) / 10,
    totalFat: Math.round(totalFat * 10) / 10,
    meals: todaysMeals
  }
}

export function getDailyGoal(): number {
  const stored = localStorage.getItem(DAILY_GOAL_KEY)
  return stored ? parseInt(stored) : 2000 // Default 2000 calories
}

export function setDailyGoal(goal: number): void {
  localStorage.setItem(DAILY_GOAL_KEY, goal.toString())
}

export function deleteMeal(mealId: string): void {
  const meals = getMeals()
  const filteredMeals = meals.filter(meal => meal.id !== mealId)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredMeals))
}