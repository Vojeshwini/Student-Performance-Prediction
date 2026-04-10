// Node definitions
export const NODES = [
  { id: 'study', label: 'Study Hours', color: '#60a5fa' },
  { id: 'attendance', label: 'Attendance', color: '#60a5fa' },
  { id: 'motivation', label: 'Motivation', color: '#10b981' },
  { id: 'stress', label: 'Stress Level', color: '#f43f5e' },
  { id: 'sleep', label: 'Sleep Quality', color: '#10b981' },
  { id: 'peers', label: 'Peer Influence', color: '#a78bfa' },
  { id: 'previous', label: 'Previous Results', color: '#c084fc' },
  { id: 'performance', label: 'Performance', color: '#fbbf24', isTarget: true }
];

// Initial Weight Matrix
export const INITIAL_WEIGHTS = [
  [ 0.0,  0.0,  0.0, -0.2, -0.1,  0.0,  0.0,  0.7], 
  [ 0.4,  0.0,  0.3, -0.1,  0.0,  0.0,  0.0,  0.5], 
  [ 0.6,  0.5,  0.0, -0.4,  0.0,  0.0,  0.0,  0.6], 
  [-0.5, -0.3, -0.4,  0.0, -0.5,  0.0,  0.0, -0.8], 
  [ 0.3,  0.4,  0.2, -0.6,  0.0,  0.0,  0.0,  0.3], 
  [ 0.2,  0.3,  0.2,  0.1, -0.1,  0.0,  0.0,  0.2], 
  [ 0.0,  0.0,  0.5, -0.2,  0.0,  0.0,  0.0,  0.6], 
  [ 0.0,  0.0,  0.0,  0.0,  0.0,  0.0,  0.0,  0.0], 
];

const sigmoid = (x) => 1 / (1 + Math.exp(-x));

export function runInferenceStep(activations, weights, lambda = 1.0) {
  const nextActivations = [...activations];
  const N = activations.length;
  
  for (let j = 0; j < N; j++) {
    let sum = 0;
    for (let i = 0; i < N; i++) {
      if (i !== j) {
        sum += weights[i][j] * activations[i];
      }
    }
    // Kosko's sensitive threshold formula
    nextActivations[j] = sigmoid(lambda * (sum - 0.5));
  }
  
  return nextActivations;
}

export function runLearningStep(activations, weights, learningRate = 0.02) {
  const N = activations.length;
  const nextWeights = weights.map(row => [...row]);
  
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      if (i !== j && weights[i][j] !== 0) {
        const sign = weights[i][j] > 0 ? 1 : -1;
        const delta = learningRate * activations[i] * (activations[j] - sign * activations[i] * weights[i][j]);
        
        let newWeight = weights[i][j] + delta;
        // CRITICAL FIX: Prevent unsupervised learning from "flipping" the meaning of things.
        // E.g., Stress should never mathematically become a "positive" influence just from corrupted data.
        if (weights[i][j] < 0 && newWeight > 0) newWeight = -0.01;
        if (weights[i][j] > 0 && newWeight < 0) newWeight = 0.01;
        
        newWeight = Math.max(-1, Math.min(1, newWeight));
        nextWeights[i][j] = newWeight;
      }
    }
  }
  
  return nextWeights;
}
