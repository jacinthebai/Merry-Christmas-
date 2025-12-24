// Wrapper for face-api.js
// Models are loaded from a public CDN

const MODEL_URL = 'https://cdn.jsdelivr.net/gh/cgarciagl/face-api.js@0.22.2/weights/';

let modelsLoaded = false;

async function loadModels() {
    if (modelsLoaded) return;
    
    try {
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        // await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL); // Heavy, maybe optional?
        // Let's just use TinyFace for box detection first to be fast
        modelsLoaded = true;
    } catch (error) {
        console.error("FaceAPI Load Error:", error);
        throw error;
    }
}

async function detectFaces(imageElement) {
    if (!modelsLoaded) await loadModels();
    
    // Use TinyFaceDetectorOptions for speed
    const detections = await faceapi.detectAllFaces(
        imageElement, 
        new faceapi.TinyFaceDetectorOptions({ inputSize: 512, scoreThreshold: 0.5 })
    );
    
    return detections;
}

window.FaceDetection = {
    loadModels,
    detectFaces
};