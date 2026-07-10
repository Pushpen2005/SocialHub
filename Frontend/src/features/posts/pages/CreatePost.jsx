import React, { useState, useRef } from 'react';
import { usePosts } from '../hooks/usePosts';

/**
 * UI Layer - CreatePost.jsx
 * Responsibility: Renders the post creation screen.
 * Handles selecting an image, inputting a caption, previewing the upload, and firing post creation.
 */
export function CreatePost({ onSuccess }) {
  const fileInputRef = useRef(null);
  const [caption, setCaption] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const { uploadPost, actionLoading, actionError } = usePosts();

  const handleFileChange = (file) => {
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file.');
    }
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const onDragLeave = () => {
    setIsDragOver(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert('Please select an image first.');
      return;
    }

    try {
      await uploadPost(imageFile, caption);
      setCaption('');
      setImageFile(null);
      setImagePreview('');
      onSuccess();
    } catch (err) {
      // Error handled by hook and exposed as actionError
    }
  };

  return (
    <div className="w-full flex flex-col items-center py-md px-margin-mobile">
      <main className="w-full max-w-[500px]">
        <div className="glass-card rounded-xl p-lg flex flex-col">
          <h2 className="text-xl font-bold text-white mb-lg text-left border-b border-white/10 pb-sm">
            Create new post
          </h2>

          <button
            type="button"
            id="load-test-image-btn"
            onClick={async () => {
              try {
                const response = await fetch('/src/assets/react.svg');
                const blob = await response.blob();
                const file = new File([blob], 'react.svg', { type: 'image/svg+xml' });
                handleFileChange(file);
              } catch (err) {
                console.error('Failed to load test image:', err);
              }
            }}
            className="mb-md bg-primary/20 text-primary font-semibold text-xs rounded-md py-xs px-sm hover:bg-primary/30 transition-all w-fit self-start"
          >
            Load Test SVG
          </button>

          {actionError && (
            <div className="w-full bg-error-container/20 border border-error/30 rounded-md p-sm mb-md text-center">
              <p className="text-error text-xs font-semibold">{actionError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-lg">
            {/* Image Selector / Preview Zone */}
            <div
              className={`w-full aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 relative select-none ${
                isDragOver ? 'border-primary bg-primary/5' : 'border-white/20 bg-surface-container-low hover:border-white/40'
              }`}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => !actionLoading && fileInputRef.current?.click()}
            >
              {imagePreview ? (
                <>
                  <img src={imagePreview} alt="Upload Preview" className="w-full h-full object-cover" />
                  {!actionLoading && (
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-all duration-300">
                      <span className="material-symbols-outlined text-[48px] text-white">edit</span>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center gap-sm text-on-surface-variant p-lg text-center">
                  <span className="material-symbols-outlined text-[64px] text-primary animate-pulse">cloud_upload</span>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">Drag photos here</span>
                    <span className="text-xs mt-xs">or click to browse from device</span>
                  </div>
                </div>
              )}

              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
                disabled={actionLoading}
              />
            </div>

            {/* Caption Input */}
            <div className="flex flex-col gap-xs text-left">
              <label htmlFor="caption" className="text-xs font-semibold text-on-surface-variant uppercase">
                Write a Caption
              </label>
              <textarea
                id="caption"
                rows="4"
                className="input-glass w-full rounded-md px-md py-sm font-sans text-sm text-on-surface placeholder-on-surface-variant focus:ring-0 resize-none"
                placeholder="Write a caption for your photo..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                required
                disabled={actionLoading}
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              className="socialhub-gradient-bg text-white font-semibold text-xs rounded-md py-sm transition-all duration-300 hover:opacity-90 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface disabled:opacity-50"
              type="submit"
              disabled={actionLoading || !imageFile}
            >
              {actionLoading ? 'Uploading Post...' : 'Share Post'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
