export interface Recipe {
  id: string
  title: string
  description?: string
  ingredients: string[]
  instructions: string
  image_url?: string  // Optional
  category?: string
  prep_time?: number
  cook_time?: number
  servings?: number
  user_id: string
  created_at: string
  updated_at: string
  profiles?: Profile
  recipe_likes?: RecipeLike[]
}

export interface Profile {
  id: string
  username?: string
  full_name?: string
  bio?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface RecipeLike {
  id: string
  user_id: string
  recipe_id: string
  created_at: string
}

export interface CreateRecipeData {
  title: string
  description?: string
  ingredients: string[]
  instructions: string
  image_url?: string
  category?: string
  prep_time?: number
  cook_time?: number
  servings?: number
}

export type UpdateRecipeData = Partial<CreateRecipeData>

export interface UpdateProfileData {
  username?: string
  full_name?: string
  bio?: string
  avatar_url?: string
}