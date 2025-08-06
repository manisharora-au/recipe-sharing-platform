'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { RecipeForm } from '@/components/recipes/RecipeForm'
import { getRecipe, updateRecipe } from '@/lib/recipes'
import { Recipe, CreateRecipeData } from '@/lib/types'
import { Edit, ArrowLeft } from 'lucide-react'

interface EditRecipePageProps {
  params: { id: string }
}

export default function EditRecipePage({ params }: EditRecipePageProps) {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setError(null)
        const data = await getRecipe(params.id)
        if (!data) {
          setError('Recipe not found')
        } else {
          setRecipe(data)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch recipe')
      } finally {
        setPageLoading(false)
      }
    }

    fetchRecipe()
  }, [params.id])

  // Redirect to login if not authenticated
  if (loading || pageLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="bg-gray-200 rounded h-64"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    router.push('/auth/login')
    return null
  }

  if (error || !recipe) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => router.back()}
          className="flex items-center text-green-600 hover:text-green-700 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
        
        <div className="bg-red-50 border border-red-200 rounded-md p-8 text-center">
          <h2 className="text-2xl font-bold text-red-800 mb-2">Recipe Not Found</h2>
          <p className="text-red-600 mb-4">
            {error || 'The recipe you are trying to edit does not exist or has been deleted.'}
          </p>
          <button
            onClick={() => router.push('/recipes')}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            Browse All Recipes
          </button>
        </div>
      </div>
    )
  }

  // Check if user owns this recipe
  if (recipe.user_id !== user.id) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => router.back()}
          className="flex items-center text-green-600 hover:text-green-700 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-8 text-center">
          <h2 className="text-2xl font-bold text-yellow-800 mb-2">Access Denied</h2>
          <p className="text-yellow-600 mb-4">
            You can only edit recipes that you have created.
          </p>
          <button
            onClick={() => router.push(`/recipes/${recipe.id}`)}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            View Recipe
          </button>
        </div>
      </div>
    )
  }

  const handleSubmit = async (data: CreateRecipeData) => {
    setIsSubmitting(true)
    try {
      const updatedRecipe = await updateRecipe(recipe.id, data)
      router.push(`/recipes/${updatedRecipe.id}`)
    } catch (error) {
      console.error('Error updating recipe:', error)
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }

  const initialData = {
    title: recipe.title,
    description: recipe.description,
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
    category: recipe.category,
    prep_time: recipe.prep_time,
    cook_time: recipe.cook_time,
    servings: recipe.servings,
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.back()}
        className="flex items-center text-green-600 hover:text-green-700 mb-8"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back
      </button>

      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Edit className="h-8 w-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Edit Recipe</h1>
        </div>
        <p className="text-gray-600">
          Update your recipe details below. All changes will be saved immediately.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <RecipeForm
          initialData={initialData}
          onSubmit={handleSubmit}
          isLoading={isSubmitting}
          submitLabel="Update Recipe"
        />
      </div>
    </div>
  )
}