'use client'

import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CreateRecipeData } from '@/lib/types'
import { ImageUpload } from '@/components/ImageUpload'
import { Trash2, Plus } from 'lucide-react'

const recipeSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  ingredients: z.array(z.string().min(1, 'Ingredient cannot be empty')).min(1, 'At least one ingredient is required'),
  instructions: z.string().min(10, 'Instructions must be at least 10 characters'),
  image_url: z.string().optional(),
  category: z.string().optional(),
  prep_time: z.number().min(0).optional(),
  cook_time: z.number().min(0).optional(),
  servings: z.number().min(1).optional(),
})

type RecipeFormData = z.infer<typeof recipeSchema>

interface RecipeFormProps {
  initialData?: Partial<CreateRecipeData>
  onSubmit: (data: CreateRecipeData) => Promise<void>
  isLoading?: boolean
  submitLabel?: string
}

const CATEGORIES = [
  'Appetizers',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Desserts',
  'Beverages',
  'Snacks',
  'Soups',
  'Salads',
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
]

export function RecipeForm({ 
  initialData, 
  onSubmit, 
  isLoading = false, 
  submitLabel = 'Save Recipe' 
}: RecipeFormProps) {
  const [error, setError] = useState<string | null>(null)
  const [imageUrl, setImageUrl] = useState(initialData?.image_url || '')

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RecipeFormData>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      ingredients: initialData?.ingredients || [''],
      instructions: initialData?.instructions || '',
      image_url: initialData?.image_url || '',
      category: initialData?.category || '',
      prep_time: initialData?.prep_time,
      cook_time: initialData?.cook_time,
      servings: initialData?.servings,
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'ingredients',
  })

  const handleFormSubmit = async (data: RecipeFormData) => {
    try {
      setError(null)
      const filteredIngredients = data.ingredients.filter(ingredient => ingredient.trim() !== '')
      await onSubmit({ 
        ...data,
        image_url: imageUrl || undefined,
        ingredients: filteredIngredients,
        prep_time: data.prep_time || undefined,
        cook_time: data.cook_time || undefined,
        servings: data.servings || undefined,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    }
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Recipe Title *
        </label>
        <input
          {...register('title')}
          type="text"
          id="title"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          placeholder="Enter recipe title"
        />
        {errors.title && (
          <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          {...register('description')}
          id="description"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          placeholder="Brief description of your recipe"
        />
      </div>

      <ImageUpload
        currentImageUrl={imageUrl}
        onImageUploaded={setImageUrl}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Ingredients *
        </label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 mb-2">
            <input
              {...register(`ingredients.${index}`)}
              type="text"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Enter ingredient"
            />
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="px-3 py-2 text-red-600 hover:text-red-800"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => append('')}
          className="flex items-center text-green-600 hover:text-green-800 text-sm"
        >
          <Plus className="h-4 w-4 mr-1" />
          Add Ingredient
        </button>
        {errors.ingredients && (
          <p className="text-red-600 text-sm mt-1">{errors.ingredients.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="instructions" className="block text-sm font-medium text-gray-700 mb-1">
          Instructions *
        </label>
        <textarea
          {...register('instructions')}
          id="instructions"
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          placeholder="Step-by-step cooking instructions"
        />
        {errors.instructions && (
          <p className="text-red-600 text-sm mt-1">{errors.instructions.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            {...register('category')}
            id="category"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="servings" className="block text-sm font-medium text-gray-700 mb-1">
            Servings
          </label>
          <input
            {...register('servings', { valueAsNumber: true })}
            type="number"
            id="servings"
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Number of servings"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="prep_time" className="block text-sm font-medium text-gray-700 mb-1">
            Prep Time (minutes)
          </label>
          <input
            {...register('prep_time', { valueAsNumber: true })}
            type="number"
            id="prep_time"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Preparation time"
          />
        </div>

        <div>
          <label htmlFor="cook_time" className="block text-sm font-medium text-gray-700 mb-1">
            Cook Time (minutes)
          </label>
          <input
            {...register('cook_time', { valueAsNumber: true })}
            type="number"
            id="cook_time"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Cooking time"
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}