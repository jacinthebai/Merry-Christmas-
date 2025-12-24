/**
 * Image Utility Functions
 */

/**
 * Loads an image from a source URL
 * @param {string} src - The image source URL
 * @returns {Promise<HTMLImageElement>} - Resolves with the image element
 */
function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = (e) => reject(new Error(`Failed to load image from ${src}`));
        img.src = src;
    });
}

/**
 * Downloads a canvas as an image file
 * @param {HTMLCanvasElement} canvas - The canvas element
 * @param {string} filename - The filename to save as
 */
function downloadCanvas(canvas, filename = 'image.png') {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// Export for global usage
window.ImageUtils = {
    loadImage,
    downloadCanvas
};