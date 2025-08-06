import Image from 'next/image'
import { Recipe } from '@/lib/types'
import { Clock, Users, Edit, Trash2 } from 'lucide-react'

interface RecipeDetailProps {
  recipe: Recipe
  isOwner?: boolean
  onEdit?: () => void
  onDelete?: () => void
}

export function RecipeDetail({ recipe, isOwner, onEdit, onDelete }: RecipeDetailProps) {
  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {recipe.image_url && (
          <div className="aspect-video relative">
            <Image
              src={recipe.image_url}
              alt={recipe.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{recipe.title}</h1>
              {recipe.description && (
                <p className="text-lg text-gray-600 mb-4">{recipe.description}</p>
              )}
            </div>
            
            {isOwner && (
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={onEdit}
                  className="flex items-center px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </button>
                <button
                  onClick={onDelete}
                  className="flex items-center px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600">
            {recipe.prep_time && (
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Prep: {recipe.prep_time} min</span>
              </div>
            )}
            
            {recipe.cook_time && (
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Cook: {recipe.cook_time} min</span>
              </div>
            )}
            
            {totalTime > 0 && (
              <div className="flex items-center space-x-1 font-medium">
                <Clock className="h-4 w-4" />
                <span>Total: {totalTime} min</span>
              </div>
            )}
            
            {recipe.servings && (
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{recipe.servings} servings</span>
              </div>
            )}
            
            {recipe.category && (
              <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                {recipe.category}
              </span>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructions</h2>
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                  {recipe.instructions}
                </div>
              </div>
            </div>
          </div>

          {recipe.profiles && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 font-medium">
                    {(recipe.profiles.full_name || recipe.profiles.username || 'A')[0].toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Recipe by {recipe.profiles.full_name || recipe.profiles.username || 'Anonymous'}
                  </p>
                  <p className="text-xs text-gray-500">
                    Created on {new Date(recipe.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}