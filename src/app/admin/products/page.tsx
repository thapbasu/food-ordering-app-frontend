'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, Search, Grid, List, Save, X, CheckCircle, AlertCircle, Upload, DollarSign, Star, Package, Image as ImageIcon, Eye, EyeOff } from 'lucide-react';
import api from '../../../../utils/api';
import { Category, Products } from '../../../../utils/types';
import Sidebar from '../../../../components/Sidebar';
import Header from '../../../../components/Header';

// Assuming Product type based on the form structure
interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<Product>({
    name: '',
    description: '',
    price: 0,
    image: '',
    category: '',
    rating: 0,
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string>('');
  const [showDescription, setShowDescription] = useState<{[key: string]: boolean}>({});

  const defaultImage = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop';

  // Fetch products & categories
  const fetchProducts = async () => {
    const { data } = await api.get('/products');    
    setProducts(data);
    
  };

  const fetchCategories = async () => {
    const { data } = await api.get('/categories');
    setCategories(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle form input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === 'price' || name === 'rating' ? Number(value) : value });
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Add or Update product
  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.category) {
      showNotification('error', 'Please fill all required fields');
      return;
    }

    try {
      const productData = {
        ...form,
        image: form.image || previewImage || defaultImage
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, productData);
        showNotification('success', 'Product updated successfully!');
      } else {
        await api.post('/products', productData);
        showNotification('success', 'Product created successfully!');
      }
      
      resetForm();
      fetchProducts();
    } catch (error) {
      showNotification('error', 'Something went wrong!');
    }
  };

  const resetForm = () => {
    setForm({ name: '', description: '', price: 0, image: '', category: '', rating: 0 });
    setEditingId(null);
    setShowForm(false);
    setSelectedFile(null);
    setPreviewImage('');
  };

  // Edit
  const handleEdit = (prod: Product) => {
    setForm(prod);
    setEditingId(prod._id || null);
    setPreviewImage(prod.image || '');
    setShowForm(true);
  };

  // Delete
  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/products/${id}`);
      showNotification('success', 'Product deleted successfully!');
      fetchProducts();
    } catch (error) {
      showNotification('error', 'Failed to delete product!');
    }
  };

  const filteredProducts = products.filter(prod =>
    prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prod.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryName = (categoryId: string) => {
    return categories.find(cat => cat._id === categoryId)?.name || 'N/A';
  };

  const toggleDescription = (productId: string) => {
    setShowDescription(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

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

          {/* Products Content */}
          <div className="p-8">
            {/* Header Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                    Product Management
                  </h1>
                  <p className="text-gray-600 mt-2">Manage your product inventory and details</p>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Plus size={20} />
                  Add Product
                </button>
              </div>

              {/* Search and Filter Bar */}
              <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-gray-200/50">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search products..."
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
                    resetForm();
                  }
                }}
              >
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-100">
                  <div className="p-6 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold text-gray-800">
                        {editingId ? 'Edit Product' : 'Add New Product'}
                      </h2>
                      <button
                        onClick={resetForm}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                        <input
                          type="text"
                          name="name"
                          placeholder="Enter product name"
                          value={form.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Price *</label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <input
                            type="number"
                            name="price"
                            placeholder="0.00"
                            value={form.price}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                            min="0"
                            step="0.01"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                        <select
                          name="category"
                          value={form.category}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                        >
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Rating (0-5)</label>
                        <div className="relative">
                          <Star className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <input
                            type="number"
                            name="rating"
                            placeholder="0"
                            value={form.rating}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                            min="0"
                            max="5"
                            step="0.1"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <textarea
                          name="description"
                          placeholder="Enter product description"
                          value={form.description}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200 resize-none"
                        />
                      </div>
                    </div>

                    {/* Right Column - Image Upload */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
                        
                        {/* File Upload */}
                        <div className="mb-4">
                          <div className="relative">
                            <input
                              type="file"
                              id="file-upload"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                            <label
                              htmlFor="file-upload"
                              className="flex flex-col items-center justify-center w-full h-32 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                            >
                              <Upload className="w-8 h-8 text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600">Click to upload image</p>
                              <p className="text-xs text-gray-400">PNG, JPG, JPEG up to 10MB</p>
                            </label>
                          </div>
                        </div>

                        {/* URL Input */}
                        <div className="mb-4">
                          <label className="block text-xs font-medium text-gray-600 mb-2">Or enter image URL</label>
                          <input
                            type="url"
                            name="image"
                            placeholder="https://example.com/image.jpg"
                            value={form.image}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all duration-200"
                          />
                        </div>

                        {/* Image Preview */}
                        <div>
                          <p className="text-sm text-gray-600 mb-2">Preview:</p>
                          <img
                            src={previewImage || form.image || defaultImage}
                            alt="Preview"
                            className="w-full h-48 object-cover rounded-xl border border-gray-200"
                            onError={(e) => {
                              e.currentTarget.src = defaultImage;
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
                    <div className="flex gap-3">
                      <button
                        onClick={resetForm}
                        className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSubmit}
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
                      >
                        <Save size={18} />
                        {editingId ? 'Update Product' : 'Create Product'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Products Display */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <div
                    key={prod._id}
                    className="group bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-200/50 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={prod.image || defaultImage}
                        alt={prod.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.src = defaultImage;
                        }}
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700">
                        ${prod.price.toFixed(2)}
                      </div>
                      {prod.rating > 0 && (
                        <div className="absolute top-3 left-3 flex items-center gap-1 bg-yellow-400/90 backdrop-blur-sm rounded-full px-2 py-1">
                          <Star size={12} className="text-white fill-white" />
                          <span className="text-xs font-medium text-white">{prod.rating}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="mb-2">
                        <h3 className="font-semibold text-lg text-gray-800 mb-1">{prod.name}</h3>
                        <p className="text-sm text-indigo-600 font-medium">{getCategoryName(prod.category)}</p>
                      </div>
                      
                      {prod.description && (
                        <div className="mb-3">
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {showDescription[prod._id!] ? prod.description : `${prod.description.substring(0, 80)}${prod.description.length > 80 ? '...' : ''}`}
                          </p>
                          {prod.description.length > 80 && (
                            <button
                              onClick={() => toggleDescription(prod._id!)}
                              className="text-xs text-indigo-500 hover:text-indigo-600 mt-1 flex items-center gap-1"
                            >
                              {showDescription[prod._id!] ? <EyeOff size={12} /> : <Eye size={12} />}
                              {showDescription[prod._id!] ? 'Show less' : 'Read more'}
                            </button>
                          )}
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(prod)}
                          className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg font-medium transition-colors duration-200"
                        >
                          <Edit3 size={16} />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(prod._id!)}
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
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200/50">Product</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200/50">Price</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200/50">Category</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b border-gray-200/50">Rating</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 border-b border-gray-200/50">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/50">
                      {filteredProducts.map((prod) => (
                        <tr key={prod._id} className="hover:bg-white/50 transition-colors duration-200">
                          <td className="px-6 py-4">
                            <img
                              src={prod.image || defaultImage}
                              alt={prod.name}
                              className="w-16 h-16 object-cover rounded-xl shadow-sm"
                              onError={(e) => {
                                e.currentTarget.src = defaultImage;
                              }}
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-800">{prod.name}</div>
                              {prod.description && (
                                <div className="text-sm text-gray-500 line-clamp-1">{prod.description}</div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-semibold text-green-600">${prod.price.toFixed(2)}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full">
                              {getCategoryName(prod.category)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {prod.rating > 0 ? (
                              <div className="flex items-center gap-1">
                                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                <span className="text-sm font-medium">{prod.rating}</span>
                              </div>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleEdit(prod)}
                                className="flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg font-medium transition-colors duration-200"
                              >
                                <Edit3 size={16} />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(prod._id!)}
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

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-600">
                  {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first product'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}