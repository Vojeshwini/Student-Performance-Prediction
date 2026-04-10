import { Play, FastForward, BrainCircuit, RefreshCw, BarChart2, User, BookOpen, Clock } from 'lucide-react';
import { NODES } from '../lib/fcm';

export default function Dashboard({ activations, onLiveSliderUpdate, onStep, onLearn, onReset, onScenario, isRefining }) {
  
  const performanceObj = NODES.findIndex(n => n.id === 'performance');
  const perfScore = (activations[performanceObj] * 100).toFixed(1);
  let scoreClass = 'warning';
  if (perfScore > 70) scoreClass = 'success';
  if (perfScore < 40) scoreClass = 'danger';

  return (
    <div className="controls-panel panel">
      
      <div className="button-group" style={{marginBottom: '0.5rem'}}>
        <button onClick={onScenario} className="primary" style={{background: 'linear-gradient(135deg, #059669, #047857)', color: 'white', border: 'none', fontSize: '0.95rem', padding: '0.75rem'}} title="Watch a full example story of a student improving over a semester.">
          <BookOpen size={18} style={{marginRight: '8px', verticalAlign: 'middle'}}/>
          Run "Stress to Success" Story
        </button>
      </div>

      <div className="section-title" style={{borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '0.5rem', marginBottom: '0.5rem'}}>
        <User size={18} style={{color: '#2563eb'}} />
        Customize The Student's Life
      </div>
      
      <div className="slider-group" style={{gap: '0.75rem'}}>
        {NODES.filter(n => !n.isTarget).map((node, i) => (
          <div key={node.id} className="slider-item">
            <div className="slider-header" style={{fontSize: '0.85rem'}}>
              <span>{node.label}</span>
              <span className="val">{(activations[i] * 100).toFixed(0)}%</span>
            </div>
            <input 
              type="range" 
              min="0" max="1" step="0.01" 
              value={activations[i]} 
              onChange={(e) => onLiveSliderUpdate(i, e.target.value)}
              title={`Drag to change how much ${node.label} the student has`}
            />
          </div>
        ))}
      </div>

      <div className="button-group" style={{marginTop: '1rem'}}>
        <button onClick={onStep} title="Jump forward 1 month in the semester" style={{padding: '0.6rem'}}>
          <Clock size={16} style={{marginRight: '6px', verticalAlign: 'middle'}}/>
          Next Month
        </button>
        <button onClick={onLearn} className="primary" style={{background: 'linear-gradient(135deg, #4f46e5, #4338ca)', color: 'white', border: 'none', padding: '0.6rem'}} title="Let the AI learn the student's behavior patterns deeply">
          <BrainCircuit size={16} style={{marginRight: '6px', verticalAlign: 'middle'}}/>
          AI Analyze
        </button>
      </div>
      <div className="button-group" style={{marginTop: '0.5rem'}}>
        <button onClick={onReset} style={{background: 'transparent', border: '1px solid rgba(0,0,0,0.2)', padding: '0.5rem'}}>
          <RefreshCw size={14} style={{marginRight: '6px', verticalAlign: 'middle'}}/>
          Start Over
        </button>
      </div>

      {/* Made the box smaller to ensure it doesn't get hidden below the scroll loop */}
      <div className="prediction-result" style={{boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)', marginTop: '1rem', padding: '1rem'}}>
        <p style={{color: '#475569', fontSize: '0.9rem', fontWeight: 600}}>Predicted Final Grade</p>
        <div className={`score ${scoreClass}`} style={{fontSize: '2.5rem', margin: '0.2rem 0'}}>{perfScore}%</div>
        <p style={{fontSize: '0.75rem', color: isRefining ? '#059669' : '#475569'}}>
          {isRefining ? 'AI is secretly learning...' : 'Updates perfectly live.'}
        </p>
      </div>
    </div>
  );
}
