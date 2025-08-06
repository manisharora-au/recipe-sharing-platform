'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { getCurrentUserProfile, updateProfile } from '@/lib/profiles'
import { getUserRecipes } from '@/lib/recipes'
import { Profile, Recipe, UpdateProfileData } from '@/lib/types'
import { RecipeCard } from '@/components/recipes/RecipeCard'
import { User, Edit, Save, X } from 'lucide-react'
import { useForm } from 'react-hook-form'

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [updateLoading, setUpdateLoading] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<UpdateProfileData>()

  useEffect(() => {
    if (authLoading) return

    if (!user) {
      router.push('/auth/login')
      return
    }

    const fetchUserData = async () => {
      try {
        setError(null)
        const [profileData, recipesData] = await Promise.all([
          getCurrentUserProfile(),
          getUserRecipes(user.id)
        ])
        
        setProfile(profileData)
        setRecipes(recipesData)
        
        if (profileData) {
          reset({
            full_name: profileData.full_name || '',
            username: profileData.username || '',
            bio: profileData.bio || '',
          })
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile')
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [user, authLoading, router, reset])

  const handleEditProfile = async (data: UpdateProfileData) => {
    setUpdateLoading(true)
    try {
      const updatedProfile = await updateProfile(data)
      setProfile(updatedProfile)
      setIsEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile')
    } finally {
      setUpdateLoading(false)
    }
  }

  const cancelEdit = () => {
    setIsEditing(false)
    if (profile) {
      reset({
        full_name: profile.full_name || '',
        username: profile.username || '',
        bio: profile.bio || '',
      })
    }
  }

  if (authLoading || loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
            <div className="space-y-2">
              <div className="h-6 bg-gray-200 rounded w-32"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-lg h-64"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-md p-8 text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-green-600" />
            </div>
            <div className="flex-1">
              {isEditing ? (
                <form onSubmit={handleSubmit(handleEditProfile)} className="space-y-4">
                  <div>
                    <input
                      {...register('full_name')}
                      placeholder="Full Name"
                      className="text-xl font-bold w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    {errors.full_name && (
                      <p className="text-red-600 text-sm mt-1">{errors.full_name.message}</p>
                    )}
                  </div>
                  <div>
                    <input
                      {...register('username')}
                      placeholder="Username"
                      className="text-gray-600 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    {errors.username && (
                      <p className="text-red-600 text-sm mt-1">{errors.username.message}</p>
                    )}
                  </div>
                  <div>
                    <textarea
                      {...register('bio')}
                      placeholder="Bio"
                      rows={3}
                      className="text-gray-700 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      type="submit"
                      disabled={updateLoading}
                      className="flex items-center px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 disabled:opacity-50"
                    >
                      <Save className="h-4 w-4 mr-1" />
                      {updateLoading ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                    >
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {profile?.full_name || 'Anonymous User'}
                  </h1>
                  {profile?.username && (
                    <p className="text-gray-600">@{profile.username}</p>
                  )}
                  {profile?.bio && (
                    <p className="text-gray-700 mt-2">{profile.bio}</p>
                  )}
                  <p className="text-sm text-gray-500 mt-2">
                    Member since {new Date(profile?.created_at || '').toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>
          </div>
          
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              <Edit className="h-4 w-4 mr-1" />
              Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* User's Recipes */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          My Recipes ({recipes.length})
        </h2>
        
        {recipes.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg mb-4">You haven&apos;t shared any recipes yet.</p>
            <button
              onClick={() => router.push('/recipes/create')}
              className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
            >
              Share Your First Recipe
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}