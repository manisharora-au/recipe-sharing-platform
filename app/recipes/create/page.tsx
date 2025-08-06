'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { RecipeForm } from '@/components/recipes/RecipeForm'
import { createRecipe } from '@/lib/recipes'
import { CreateRecipeData } from '@/lib/types'
import { ChefHat } from 'lucide-react'

export default function CreateRecipePage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Redirect to login if not authenticated
  if (loading) {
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

  const handleSubmit = async (data: CreateRecipeData) => {
    setIsSubmitting(true)
    try {
      const newRecipe = await createRecipe(data)
      router.push(`/recipes/${newRecipe.id}`)
    } catch (error) {
      console.error('Error creating recipe:', error)
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <ChefHat className="h-8 w-8 text-green-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Create New Recipe</h1>
        </div>
        <p className="text-gray-600">
          Share your favorite recipe with the community. Fill in the details below to get started.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <RecipeForm
          onSubmit={handleSubmit}
          isLoading={isSubmitting}
          submitLabel="Create Recipe"
        />
      </div>
    </div>
  )
}