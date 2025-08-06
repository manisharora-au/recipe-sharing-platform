import Link from 'next/link'
import { ChefHat, Search, Plus, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <ChefHat className="h-16 w-16 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to RecipeShare
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover, share, and save delicious recipes from home cooks around the world. 
            Join our community of food lovers and start your culinary journey today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/recipes"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
            >
              <Search className="h-5 w-5 mr-2" />
              Browse Recipes
            </Link>
            <Link
              href="/auth/signup"
              className="inline-flex items-center px-6 py-3 border border-green-600 text-base font-medium rounded-md text-green-600 bg-white hover:bg-green-50"
            >
              <Plus className="h-5 w-5 mr-2" />
              Join & Share
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Discover Recipes</h3>
            <p className="text-gray-600">
              Browse thousands of recipes from home cooks worldwide. Find your next favorite dish.
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Plus className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Share Your Recipes</h3>
            <p className="text-gray-600">
              Upload your favorite family recipes and share them with the community.
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Join the Community</h3>
            <p className="text-gray-600">
              Connect with fellow food enthusiasts and build your personal recipe collection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
