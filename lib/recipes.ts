import { supabase } from '@/lib/supabase'
import { Recipe, CreateRecipeData, UpdateRecipeData } from '@/lib/types'

export async function getRecipes(): Promise<Recipe[]> {
  const { data, error } = await supabase
    .from('recipes')
    .select(`
      *,
      profiles!recipes_user_id_fkey (
        id,
        username,
        full_name
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch recipes: ${error.message}`)
  }

  return data || []
}

export async function getRecipe(id: string): Promise<Recipe | null> {
  const { data, error } = await supabase
    .from('recipes')
    .select(`
      *,
      profiles!recipes_user_id_fkey (
        id,
        username,
        full_name
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') {
      return null // Recipe not found
    }
    throw new Error(`Failed to fetch recipe: ${error.message}`)
  }

  return data
}

export async function createRecipe(recipeData: CreateRecipeData): Promise<Recipe> {
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    throw new Error('You must be logged in to create a recipe')
  }

  const { data, error } = await supabase
    .from('recipes')
    .insert({
      ...recipeData,
      user_id: user.id,
    })
    .select(`
      *,
      profiles!recipes_user_id_fkey (
        id,
        username,
        full_name
      )
    `)
    .single()

  if (error) {
    throw new Error(`Failed to create recipe: ${error.message}`)
  }

  return data
}

export async function updateRecipe(id: string, recipeData: UpdateRecipeData): Promise<Recipe> {
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    throw new Error('You must be logged in to update a recipe')
  }

  const { data, error } = await supabase
    .from('recipes')
    .update(recipeData)
    .eq('id', id)
    .eq('user_id', user.id) // Ensure user can only update their own recipes
    .select(`
      *,
      profiles!recipes_user_id_fkey (
        id,
        username,
        full_name
      )
    `)
    .single()

  if (error) {
    throw new Error(`Failed to update recipe: ${error.message}`)
  }

  return data
}

export async function deleteRecipe(id: string): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    throw new Error('You must be logged in to delete a recipe')
  }

  const { error } = await supabase
    .from('recipes')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id) // Ensure user can only delete their own recipes

  if (error) {
    throw new Error(`Failed to delete recipe: ${error.message}`)
  }
}

export async function searchRecipes(query: string, category?: string): Promise<Recipe[]> {
  let queryBuilder = supabase
    .from('recipes')
    .select(`
      *,
      profiles!recipes_user_id_fkey (
        id,
        username,
        full_name
      )
    `)

  if (query) {
    queryBuilder = queryBuilder.or(
      `title.ilike.%${query}%,description.ilike.%${query}%,ingredients.cs.{${query}}`
    )
  }

  if (category && category !== 'all') {
    queryBuilder = queryBuilder.eq('category', category)
  }

  queryBuilder = queryBuilder.order('created_at', { ascending: false })

  const { data, error } = await queryBuilder

  if (error) {
    throw new Error(`Failed to search recipes: ${error.message}`)
  }

  return data || []
}

export async function getUserRecipes(userId: string): Promise<Recipe[]> {
  const { data, error } = await supabase
    .from('recipes')
    .select(`
      *,
      profiles!recipes_user_id_fkey (
        id,
        username,
        full_name
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch user recipes: ${error.message}`)
  }

  return data || []
}