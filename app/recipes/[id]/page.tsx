'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { RecipeDetail } from '@/components/recipes/RecipeDetail'
import { getRecipe, deleteRecipe } from '@/lib/recipes'
import { Recipe } from '@/lib/types'
import { ArrowLeft } from 'lucide-react'

interface RecipePageProps {
  params: { id: string }
}

export default function RecipePage({ params }: RecipePageProps) {
  const router = useRouter()
  const { user } = useAuth()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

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
        setLoading(false)
      }
    }

    fetchRecipe()
  }, [params.id])

  const handleEdit = () => {
    router.push(`/recipes/${params.id}/edit`)
  }

  const handleDelete = async () => {
    if (!recipe || !window.confirm('Are you sure you want to delete this recipe? This action cannot be undone.')) {
      return
    }

    setDeleteLoading(true)
    try {
      await deleteRecipe(recipe.id)
      router.push('/recipes')
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete recipe')
    } finally {
      setDeleteLoading(false)
    }
  }

  const handleGoBack = () => {
    router.back()
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="bg-gray-200 rounded-lg h-96 mb-8"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !recipe) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={handleGoBack}
          className="flex items-center text-green-600 hover:text-green-700 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
        
        <div className="bg-red-50 border border-red-200 rounded-md p-8 text-center">
          <h2 className="text-2xl font-bold text-red-800 mb-2">Recipe Not Found</h2>
          <p className="text-red-600 mb-4">
            {error || 'The recipe you are looking for does not exist or has been deleted.'}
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

  const isOwner = user && user.id === recipe.user_id

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={handleGoBack}
        className="flex items-center text-green-600 hover:text-green-700 mb-8"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back
      </button>

      <RecipeDetail
        recipe={recipe}
        isOwner={isOwner}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      
      {deleteLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg">
            <p className="text-gray-900">Deleting recipe...</p>
          </div>
        </div>
      )}
    </div>
  )
}