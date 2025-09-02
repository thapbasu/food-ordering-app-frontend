'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, Search, Grid, List, Save, X, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../../../utils/api';
import { Category } from '../../../../utils/types';
import Sidebar from '../../../../components/Sidebar';
import Header from '../../../../components/Header';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const defaultImage = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop';

  const fetchCategories = async () => {
    const { data } = await api.get('/categories');
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = async () => {
    if (!name.trim()) return;
    
    const categoryData = { 
      name: name.trim(), 
      image: image.trim() || defaultImage 
    };
    
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, categoryData);
        showNotification('success', 'Category updated successfully!');
      } else {
        await api.post('/categories', categoryData);
        showNotification('success', 'Category created successfully!');
      }
      setName('');
      setImage('');
      setEditingId(null);
      setShowForm(false);
      fetchCategories();
    } catch (error) {
      showNotification('error', 'Something went wrong!');
    }
  };

  const handleEdit = (cat: Category) => {
    setName(cat.name);
    setImage(cat.image);
    setEditingId(cat._id || null);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/categories/${id}`);
      showNotification('success', 'Category deleted successfully!');
      fetchCategories();
    } catch (error) {
      showNotification('error', 'Failed to delete category!');
    }
  };

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg backdrop-blur-sm transition-all duration-500 ${
          notification.type === 'success' 
            ? 'bg-emerald-500/90 text-white' 
            : 'bg-red-500/90 text-white'
        }`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {notification.message}
        </div>
      )}

      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header />

          {/* Categories Content */}
          <div className="p-8">
            {/* Header Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                    Category Management
                  </h1>
                  <p className="text-gray-600 mt-2">Organize and manage your product categories</p>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Plus size={20} />
                  Add Category
                </button>
              </div>

              {/* Search and Filter Bar */}
              <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-gray-200/50">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search categories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-3 rounded-lg transition-all duration-200 ${
                      viewMode === 'grid'
                        ? 'bg-indigo-500 text-white shadow-lg'
                        : 'bg-white/50 text-gray-600 hover:bg-white/80'
                    }`}
                  >
                    <Grid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-3 rounded-lg transition-all duration-200 ${
                      viewMode === 'list'
                        ? 'bg-indigo-500 text-white shadow-lg'
                        : 'bg-white/50 text-gray-600 hover:bg-white/80'
                    }`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Add/Edit Form Modal */}
            {showForm && (
              <div 
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center p-4"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setShowForm(false);
                    setEditingId(null);
                    setName('');
                    setImage('');
                  }
                }}
              >
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold text-gray-800">
                        {editingId ? 'Edit Category' : 'Add New Category'}
                      </h2>
                      <button
                        onClick={() => {
                          setShowForm(false);
                          setEditingId(null);
                          setName('');
                          setImage('');
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category Name</label>
                      <input
                        type="text"
                        placeholder="Enter category name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                      <input
                        type="url"
                        placeholder={`Enter image URL (optional - defaults to placeholder)`}
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                      />
                    </div>
                    {(image || !image) && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600 mb-2">Preview:</p>
                        <img
                          src={image || defaultImage}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-lg border border-gray-200"
                          onError={(e) => {
                            e.currentTarget.src = defaultImage;
                          }}
                        />
                      </div>
                    )}
                    <div className="flex gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setEditingId(null);
                          setName('');
                          setImage('');
                        }}
                        className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white px-4 py-3 rounded-xl font-medium shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
                      >
                        <Save size={18} />
                        {editingId ? 'Update' : 'Create'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Categories Display */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCategories.map((cat) => (
                  <div
                    key={cat._id}
                    className="group bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-200/50 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={cat.image || defaultImage}
                        alt={cat.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.src = defaultImage;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg text-gray-800 mb-3">{cat.name}</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg font-medium transition-colors duration-200"
                        >
                          <Edit3 size={16} />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(cat._id!)}
                          className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg font-medium transition-colors duration-200"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200/50">Image</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200/50">Category Name</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 border-b border-gray-200/50">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/50">
                      {filteredCategories.map((cat) => (
                        <tr key={cat._id} className="hover:bg-white/50 transition-colors duration-200">
                          <td className="px-6 py-4">
                            <img
                              src={cat.image || defaultImage}
                              alt={cat.name}
                              className="w-16 h-16 object-cover rounded-xl shadow-sm"
                              onError={(e) => {
                                e.currentTarget.src = defaultImage;
                              }}
                            />
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-medium text-gray-800">{cat.name}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleEdit(cat)}
                                className="flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg font-medium transition-colors duration-200"
                              >
                                <Edit3 size={16} />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(cat._id!)}
                                className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg font-medium transition-colors duration-200"
                              >
                                <Trash2 size={16} />
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {filteredCategories.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Grid size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No categories found</h3>
                <p className="text-gray-600">
                  {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first category'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}