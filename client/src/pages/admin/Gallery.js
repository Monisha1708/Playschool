import React, { useState, useEffect } from 'react';
import {
  getGallery,
  getGalleryCategories,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
  toggleGalleryImage,
  reorderGalleryImages
} from '../../services/api';

function Gallery() {
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [draggedItem, setDraggedItem] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    category: '',
    image: null,
    sortOrder: '',
    isActive: true
  });

  useEffect(() => {
    loadGallery();
    loadCategories();
  }, [selectedCategory]);

  async function loadGallery() {
    setLoading(true);
    try {
      const data = await getGallery(selectedCategory);
      setImages(data);
    } catch (err) {
      setError(err?.message || 'Failed to load gallery');
    } finally {
      setLoading(false);
    }
  }

  async function loadCategories() {
    try {
      const data = await getGalleryCategories();
      setCategories(data);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  }

  function handleInputChange(e) {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  }

  function resetForm() {
    setFormData({
      category: '',
      image: null,
      sortOrder: '',
      isActive: true
    });
    setEditingImage(null);
    setShowForm(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const submitData = new FormData();
    submitData.append('title', formData.title);
    submitData.append('category', formData.category);
    submitData.append('sortOrder', formData.sortOrder || '');
    submitData.append('isActive', formData.isActive);

    if (formData.image) {
      submitData.append('image', formData.image);
    }

    try {
      if (editingImage) {
        await updateGalleryImage(editingImage._id, submitData);
      } else {
        if (!formData.image) {
          setError('Image is required for new gallery items');
          return;
        }
        await createGalleryImage(submitData);
      }
      
      resetForm();
      loadGallery();
    } catch (err) {
      setError(err?.message || 'Failed to save gallery image');
    }
  }

  function handleEdit(image) {
    setEditingImage(image);
    setFormData({
      category: image.category || '',
      image: null,
      sortOrder: image.sortOrder?.toString() || '',
      isActive: image.isActive !== false
    });
    setShowForm(true);
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this image?')) {
      return;
    }

    try {
      await deleteGalleryImage(id);
      loadGallery();
    } catch (err) {
      setError(err?.message || 'Failed to delete image');
    }
  }

  async function handleToggle(id) {
    try {
      await toggleGalleryImage(id);
      loadGallery();
    } catch (err) {
      setError(err?.message || 'Failed to toggle image status');
    }
  }

  function handleDragStart(e, index) {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }

  async function handleDrop(e, dropIndex) {
    e.preventDefault();
    
    if (draggedItem === null || draggedItem === dropIndex) {
      return;
    }

    const draggedImage = images[draggedItem];
    const newImages = [...images];
    newImages.splice(draggedItem, 1);
    newImages.splice(dropIndex, 0, draggedImage);

    // Update sort orders
    const imageOrders = newImages.map((img, index) => ({
      id: img._id,
      sortOrder: index + 1
    }));

    try {
      await reorderGalleryImages(imageOrders);
      setImages(newImages);
    } catch (err) {
      setError(err?.message || 'Failed to reorder images');
      loadGallery(); // Reload to restore original order
    } finally {
      setDraggedItem(null);
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gallery Management</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add New Image
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Filter by Category:</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border rounded px-3 py-2 w-full max-w-xs"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Gallery Images Grid */}
      {loading ? (
        <div className="text-center py-8">Loading gallery...</div>
      ) : images.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No images found. Add your first gallery image!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={image._id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              className={`bg-white rounded-lg shadow-md overflow-hidden cursor-move ${
                !image.isActive ? 'opacity-60' : ''
              } ${draggedItem === index ? 'opacity-50' : ''}`}
            >
              <img
                src={`http://localhost:5000${image.image}`}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
                  <span>Category: {image.category}</span>
                  <span>Order: {image.sortOrder}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`text-xs px-2 py-1 rounded ${
                    image.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {image.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <div className="space-x-2">
                    <button
                      onClick={() => handleEdit(image)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleToggle(image._id)}
                      className="text-yellow-600 hover:text-yellow-800 text-sm"
                    >
                      {image.isActive ? 'Hide' : 'Show'}
                    </button>
                    <button
                      onClick={() => handleDelete(image._id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingImage ? 'Edit Gallery Image' : 'Add New Gallery Image'}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Category *</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Events, Activities, Classroom"
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Sort Order</label>
                <input
                  type="number"
                  name="sortOrder"
                  value={formData.sortOrder}
                  onChange={handleInputChange}
                  min="1"
                  placeholder="Auto-assigned if empty"
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Image {editingImage ? '(Leave empty to keep current)' : '*'}
                </label>
                <input
                  type="file"
                  name="image"
                  onChange={handleInputChange}
                  accept="image/*"
                  required={!editingImage}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="mr-2"
                  />
                  <span className="text-sm font-medium">Active (visible on public gallery)</span>
                </label>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  {editingImage ? 'Update' : 'Add'} Image
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
