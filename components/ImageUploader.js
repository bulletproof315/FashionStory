function ImageUploader({ images, setImages, coverIndex, setCoverIndex }) {
  try {
    const handleFileChange = (e) => {
      const files = Array.from(e.target.files);
      files.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result]);
        };
        reader.readAsDataURL(file);
      });
    };

    const removeImage = (idx) => {
      setImages(prev => prev.filter((_, i) => i !== idx));
      if (coverIndex === idx) {
        setCoverIndex(0);
      } else if (coverIndex > idx) {
        setCoverIndex(coverIndex - 1);
      }
    };

    return (
      <div>
        <label className="block text-sm font-medium mb-2">Product Images</label>
        <input 
          type="file" 
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="w-full px-3 py-2 border rounded mb-4"
        />
        <div className="grid grid-cols-3 gap-2">
          {images.map((img, idx) => (
            <div key={idx} className="relative">
              <img src={img} alt={`Product ${idx + 1}`} className="w-full h-24 object-cover rounded" />
              <button 
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
              >
                ×
              </button>
              <button
                type="button"
                onClick={() => setCoverIndex(idx)}
                className={`absolute bottom-1 left-1 text-xs px-2 py-1 rounded ${coverIndex === idx ? 'bg-green-500 text-white' : 'bg-white'}`}
              >
                {coverIndex === idx ? 'Cover' : 'Set Cover'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('ImageUploader error:', error);
    return null;
  }
}