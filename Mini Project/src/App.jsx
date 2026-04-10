import { useState, useCallback, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import PerformanceChart from './components/PerformanceChart';
import { INITIAL_WEIGHTS, runInferenceStep, runLearningStep } from './lib/fcm';

const RAW_DEFAULT = [0.5, 0.8, 0.6, 0.4, 0.7, 0.3, 0.6, 0.0];

function clampInputs(original, predicted) {
  const result = [...original];
  result[7] = predicted[7]; 
  return result;
}

// Ensure the initial application state mathematically computes the correct base Prediction!
const initialPrediction = runInferenceStep(RAW_DEFAULT, INITIAL_WEIGHTS, 2.0);
const DEFAULT_ACTIVATIONS = clampInputs(RAW_DEFAULT, initialPrediction);

function buildHistoryPoint(stepName, acts) {
  return {
    name: stepName,
    Performance: Math.round(acts[7] * 100),
    Motivation: Math.round(acts[2] * 100),
    Stress: Math.round(acts[3] * 100),
    Sleep: Math.round(acts[4] * 100),
  };
}


function App() {
  const [activations, setActivations] = useState(DEFAULT_ACTIVATIONS);
  const [weights, setWeights] = useState(INITIAL_WEIGHTS);
  const [isRefining, setIsRefining] = useState(false);
  const [history, setHistory] = useState([buildHistoryPoint('Live Adjustments', DEFAULT_ACTIVATIONS)]);
  const [stepCount, setStepCount] = useState(0);

  // When sliders move, update the activations AND the last point in the Graph so it animates live!
  const handleLiveSliderUpdate = useCallback((index, value) => {
    setActivations(prev => {
      const nextArr = [...prev];
      nextArr[index] = parseFloat(value);
      const livePrediction = runInferenceStep(nextArr, weights, 2.0);
      const clamped = clampInputs(nextArr, livePrediction);
      
      setHistory(h => {
        const newH = [...h];
        newH[newH.length - 1] = buildHistoryPoint(newH[newH.length - 1].name, clamped);
        return newH;
      });

      return clamped;
    });
  }, [weights]);

  const handleStep = useCallback(() => {
    setActivations(prev => {
      const next = runInferenceStep(prev, weights, 2.0);
      const clamped = clampInputs(prev, next);
      setHistory(h => [...h, buildHistoryPoint(`Month ${stepCount + 1}`, clamped)]);
      return clamped;
    });
    setStepCount(c => c + 1);
  }, [weights, stepCount]);

  const handleLearn = useCallback(() => {
    setIsRefining(true);
    
    setWeights(prevW => {
      let w = prevW;
      for(let i=0; i<3; i++) { 
          w = runLearningStep(activations, w, 0.05);
      }
      
      setActivations(prevActs => {
        const nextActs = runInferenceStep(prevActs, w, 2.0);
        const clamped = clampInputs(prevActs, nextActs);
        setHistory(h => [...h, buildHistoryPoint(`AI Adjusted Predictions`, clamped)]);
        return clamped;
      });
      return w;
    });

    setStepCount(c => c + 1);
    setTimeout(() => setIsRefining(false), 500);
  }, [activations, stepCount]);

  const handleScenario = useCallback(() => {
    const initActs = [0.2, 0.5, 0.2, 0.9, 0.1, 0.5, 0.4, 0.0];
    const initialPrediction = runInferenceStep(initActs, INITIAL_WEIGHTS, 2.0);
    initActs[7] = initialPrediction[7]; 
    
    setActivations(initActs);
    setWeights(INITIAL_WEIGHTS);
    setStepCount(0);
    const h = [buildHistoryPoint('1. Bad Habits Start', initActs)];
    
    const mid1Raw = runInferenceStep(initActs, INITIAL_WEIGHTS, 2.0);
    const mid1 = clampInputs(initActs, mid1Raw);
    h.push(buildHistoryPoint('2. Midterms (Failing)', mid1));
    
    let w = INITIAL_WEIGHTS;
    for(let i=0; i<5; i++) { w = runLearningStep(mid1, w, 0.05); }
    
    const mid2 = [...mid1];
    mid2[4] = 0.8; 
    mid2[2] = 0.9; 
    mid2[3] = 0.2; 
    const mid2Prediction = runInferenceStep(mid2, w, 2.0);
    mid2[7] = mid2Prediction[7];
    h.push(buildHistoryPoint('3. Lifestyle Intervention', mid2));
    
    const finalActsRaw = runInferenceStep(mid2, w, 2.0);
    const finalActs = clampInputs(mid2, finalActsRaw);
    h.push(buildHistoryPoint('4. Final Exam (Success!)', finalActs));
    
    setActivations(finalActs);
    setWeights(w);
    setHistory(h);
    setStepCount(4);
  }, []);

  const handleReset = useCallback(() => {
    setActivations(DEFAULT_ACTIVATIONS);
    setWeights(INITIAL_WEIGHTS);
    setIsRefining(false);
    setStepCount(0);
    setHistory([buildHistoryPoint('Live Adjustments', DEFAULT_ACTIVATIONS)]);
  }, []);

  return (
    <div className="app-container">
      <header>
        <h1>Student Success AI Predictor</h1>
        <p>A smart, easy-to-use tool that automatically predicts a student's final grade based on their everyday habits.</p>
      </header>
      <main className="main-content">
        <Dashboard 
          activations={activations} 
          onLiveSliderUpdate={handleLiveSliderUpdate} 
          onStep={handleStep}
          onLearn={handleLearn}
          onReset={handleReset}
          onScenario={handleScenario}
          isRefining={isRefining}
        />
        <div className="visualization-panel panel">
          <div className="section-title">The Student's Journey Over Time</div>
          <p style={{fontSize: '0.9rem', color: '#475569', marginBottom: '1rem'}}>
            Watch how changing habits (Bars) directly control the Final Grade (Yellow Line).
          </p>
          <div className="visualization-container">
            <PerformanceChart historyData={history} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
