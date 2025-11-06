function ProductForm({ product, onClose, onSave }) {
  try {
    const [formData, setFormData] = React.useState({
      name: product?.name || '',
      price: product?.price || '',
      category: product?.category || 'indian',
      description: product?.description || ''
    });
    const [images, setImages] = React.useState(product?.images || []);
    const [coverIndex, setCoverIndex] = React.useState(0);

    const handleSubmit = (e) => {
      e.preventDefault();
      const productData = {
        ...formData,
        images: images,
        image: images[coverIndex] || images[0]
      };
      
      if (product) {
        updateProduct(product.id, productData);
      } else {
        addProduct(productData);
      }
      onSave();
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
        <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4 my-8">
          <h2 className="text-2xl font-bold mb-6">{product ? 'Edit' : 'Add'} Product</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Price (₹)</label>
              <input 
                type="number" 
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-3 py-2 border rounded"
              >
                <option value="indian">Indian Wear</option>
                <option value="western">Western Wear</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                rows="3"
              />
            </div>
            <ImageUploader 
              images={images}
              setImages={setImages}
              coverIndex={coverIndex}
              setCoverIndex={setCoverIndex}
            />
            <div className="flex gap-3 pt-4">
              <button type="submit" className="flex-1 bg-[var(--primary-color)] text-white py-2 rounded hover:opacity-90">Save</button>
              <button type="button" onClick={onClose} className="flex-1 bg-gray-300 py-2 rounded hover:bg-gray-400">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductForm component error:', error);
    return null;
  }
}
