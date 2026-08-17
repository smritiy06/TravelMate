import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, Calendar, Users, Heart, Wallet, Gauge, CalendarClock, Car, FileText, ChevronLeft, ChevronRight, Compass, Check } from 'lucide-react';
import { destinations } from '../data/destinations.js';
import { generateItinerary } from '../utils/itineraryGenerator.js';
import { saveTrip } from '../utils/storage.js';

const steps = [
  { id: 'destination', title: 'Destination', icon: MapPin },
  { id: 'dates', title: 'Dates', icon: Calendar },
  { id: 'purpose', title: 'Purpose', icon: Users },
  { id: 'interests', title: 'Interests', icon: Heart },
  { id: 'budget', title: 'Budget', icon: Wallet },
  { id: 'pace', title: 'Pace', icon: Gauge },
  { id: 'existing', title: 'Existing Plans', icon: CalendarClock },
  { id: 'transport', title: 'Transport', icon: Car },
  { id: 'detail', title: 'Detail Level', icon: FileText },
];

const purposeOptions = ['Vacation', 'Personal', 'Work', 'Family', 'Event', 'College', 'Other'];
const interestOptions = ['Nature', 'History & Culture', 'Adventure', 'Beaches', 'Art', 'Shopping', 'Photography', 'Nightlife', 'Local Experiences', 'Relaxation'];
const budgetRanges = ['₹10k–₹25k', '₹25k–₹50k', '₹50k–₹1L', '₹1L+', 'Flexible'];
const paceOptions = [
  { value: 'Relaxed', label: 'Relaxed', desc: 'Fewer activities, more free time' },
  { value: 'Balanced', label: 'Balanced', desc: 'A good mix of activities and leisure' },
  { value: 'Packed', label: 'Packed', desc: 'Action-packed, see as much as possible' },
];
const transportOptions = ['Personal vehicle', 'Cab', 'Public transport', 'Walking', 'Rental', 'Mixed', 'Not decided'];
const detailOptions = [
  { value: 'Overview', desc: 'High-level summary of each day' },
  { value: 'Day-wise', desc: 'Day-by-day activities and timings' },
  { value: 'Detailed', desc: 'Full details with costs and tips' },
];

export default function PlanTrip() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isCreating, setIsCreating] = useState(false);

  const [formData, setFormData] = useState({
    destination: searchParams.get('destination') || '',
    startDate: '',
    endDate: '',
    duration: 3,
    dateMode: 'duration',
    purpose: 'Vacation',
    interests: [],
    budget: { range: 'Flexible', type: 'total' },
    pace: 'Balanced',
    existingPlans: [],
    transport: 'Not decided',
    itineraryDetail: 'Day-wise',
  });

  // Temp state for adding existing plans
  const [newPlan, setNewPlan] = useState({ title: '', date: '', time: '', endTime: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInterest = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const addExistingPlan = () => {
    if (!newPlan.title) return;
    setFormData(prev => ({
      ...prev,
      existingPlans: [...prev.existingPlans, { ...newPlan }],
    }));
    setNewPlan({ title: '', date: '', time: '', endTime: '' });
  };

  const removeExistingPlan = (index) => {
    setFormData(prev => ({
      ...prev,
      existingPlans: prev.existingPlans.filter((_, i) => i !== index),
    }));
  };

  const canProceed = () => {
    if (currentStep === 0 && !formData.destination) return false;
    return true;
  };

  const handleCreate = () => {
    setIsCreating(true);
    // Simulate brief generation time
    setTimeout(() => {
      const trip = generateItinerary(formData);
      saveTrip(trip);
      navigate(`/trip/${trip.id}`);
    }, 800);
  };

  const goNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <main className="plan-page">
      <div className="container-wide plan-container">
        {/* Header */}
        <div className="plan-header">
          <h1 className="plan-title">Plan Your Trip</h1>
          <p className="plan-subtitle">Tell us about your trip and we'll create a tailored itinerary</p>
        </div>

        {/* Progress */}
        <div className="plan-progress">
          <div className="plan-progress-bar">
            <div
              className="plan-progress-fill"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          <div className="plan-progress-steps">
            {steps.map((step, i) => (
              <button
                key={step.id}
                className={`plan-step-dot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'completed' : ''}`}
                onClick={() => i <= currentStep && setCurrentStep(i)}
                aria-label={`Step ${i + 1}: ${step.title}`}
                title={step.title}
                type="button"
              >
                {i < currentStep ? <Check size={12} /> : <span>{i + 1}</span>}
              </button>
            ))}
          </div>
          <div className="plan-step-label">
            Step {currentStep + 1} of {steps.length} — {currentStepData.title}
          </div>
        </div>

        {/* Step Content */}
        <div className="plan-step-content">
          {/* Step 1: Destination */}
          {currentStep === 0 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">Where do you want to go?</h2>
              <p className="step-desc">Choose your destination to get started</p>
              <div className="dest-select-grid">
                {destinations.map(dest => (
                  <button
                    key={dest.id}
                    className={`dest-select-card ${formData.destination === dest.id ? 'dest-select-active' : ''}`}
                    onClick={() => updateField('destination', dest.id)}
                    type="button"
                  >
                    <img src={dest.image} alt={dest.name} className="dest-select-img" loading="lazy" />
                    <div className="dest-select-info">
                      <span className="dest-select-name">{dest.name}</span>
                      <span className="dest-select-country">{dest.country}</span>
                    </div>
                    {formData.destination === dest.id && (
                      <div className="dest-select-check"><Check size={16} /></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Dates */}
          {currentStep === 1 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">When are you travelling?</h2>
              <p className="step-desc">Set your dates or just tell us how many days</p>
              <div className="date-mode-tabs">
                {['exact', 'duration', 'undecided'].map(mode => (
                  <button
                    key={mode}
                    className={`date-mode-tab ${formData.dateMode === mode ? 'date-mode-active' : ''}`}
                    onClick={() => updateField('dateMode', mode)}
                    type="button"
                  >
                    {mode === 'exact' ? 'Exact Dates' : mode === 'duration' ? 'Number of Days' : 'Not Decided'}
                  </button>
                ))}
              </div>
              {formData.dateMode === 'exact' && (
                <div className="date-inputs">
                  <div className="form-group">
                    <label className="form-label" htmlFor="startDate">Start date</label>
                    <input
                      id="startDate"
                      type="date"
                      className="input-field"
                      value={formData.startDate}
                      onChange={(e) => updateField('startDate', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="endDate">End date</label>
                    <input
                      id="endDate"
                      type="date"
                      className="input-field"
                      value={formData.endDate}
                      onChange={(e) => updateField('endDate', e.target.value)}
                    />
                  </div>
                </div>
              )}
              {formData.dateMode === 'duration' && (
                <div className="duration-input">
                  <label className="form-label" htmlFor="duration">Number of days</label>
                  <div className="duration-counter">
                    <button
                      className="duration-btn"
                      onClick={() => updateField('duration', Math.max(1, formData.duration - 1))}
                      type="button"
                      aria-label="Decrease days"
                    >−</button>
                    <input
                      id="duration"
                      type="number"
                      min="1"
                      max="30"
                      className="duration-num"
                      value={formData.duration}
                      onChange={(e) => updateField('duration', Math.max(1, parseInt(e.target.value) || 1))}
                    />
                    <button
                      className="duration-btn"
                      onClick={() => updateField('duration', Math.min(30, formData.duration + 1))}
                      type="button"
                      aria-label="Increase days"
                    >+</button>
                  </div>
                </div>
              )}
              {formData.dateMode === 'undecided' && (
                <p className="step-note">No worries! We'll create a flexible itinerary. You can add dates later.</p>
              )}
            </div>
          )}

          {/* Step 3: Purpose */}
          {currentStep === 2 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">What's the purpose of your trip?</h2>
              <p className="step-desc">This helps us tailor your itinerary (optional)</p>
              <div className="option-grid">
                {purposeOptions.map(opt => (
                  <button
                    key={opt}
                    className={`option-btn ${formData.purpose === opt ? 'option-btn-active' : ''}`}
                    onClick={() => updateField('purpose', opt)}
                    type="button"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Interests */}
          {currentStep === 3 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">What are you interested in?</h2>
              <p className="step-desc">Select all that appeal to you</p>
              <div className="option-grid">
                {interestOptions.map(opt => (
                  <button
                    key={opt}
                    className={`option-btn ${formData.interests.includes(opt) ? 'option-btn-active' : ''}`}
                    onClick={() => toggleInterest(opt)}
                    type="button"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <button
                className="surprise-btn"
                onClick={() => {
                  const shuffled = [...interestOptions].sort(() => 0.5 - Math.random());
                  setFormData(prev => ({ ...prev, interests: shuffled.slice(0, 3) }));
                }}
                type="button"
              >
                ✨ Surprise me
              </button>
            </div>
          )}

          {/* Step 5: Budget */}
          {currentStep === 4 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">What's your budget?</h2>
              <p className="step-desc">Optional — helps us suggest appropriate options</p>
              <div className="option-grid">
                {budgetRanges.map(range => (
                  <button
                    key={range}
                    className={`option-btn ${formData.budget.range === range ? 'option-btn-active' : ''}`}
                    onClick={() => updateField('budget', { ...formData.budget, range })}
                    type="button"
                  >
                    {range}
                  </button>
                ))}
              </div>
              <div className="budget-type-toggle">
                <button
                  className={`budget-type-btn ${formData.budget.type === 'per-person' ? 'budget-type-active' : ''}`}
                  onClick={() => updateField('budget', { ...formData.budget, type: 'per-person' })}
                  type="button"
                >
                  Per Person
                </button>
                <button
                  className={`budget-type-btn ${formData.budget.type === 'total' ? 'budget-type-active' : ''}`}
                  onClick={() => updateField('budget', { ...formData.budget, type: 'total' })}
                  type="button"
                >
                  Total Trip
                </button>
              </div>
            </div>
          )}

          {/* Step 6: Pace */}
          {currentStep === 5 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">What's your travel pace?</h2>
              <p className="step-desc">How packed do you want your days to be?</p>
              <div className="pace-options">
                {paceOptions.map(opt => (
                  <button
                    key={opt.value}
                    className={`pace-card ${formData.pace === opt.value ? 'pace-card-active' : ''}`}
                    onClick={() => updateField('pace', opt.value)}
                    type="button"
                  >
                    <span className="pace-label">{opt.label}</span>
                    <span className="pace-desc">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 7: Existing Plans */}
          {currentStep === 6 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">Any existing plans?</h2>
              <p className="step-desc">Add fixed events we should plan around (optional)</p>
              <div className="existing-plans">
                {formData.existingPlans.map((plan, i) => (
                  <div key={i} className="existing-plan-item">
                    <div>
                      <strong>{plan.title}</strong>
                      {plan.date && <span> — {plan.date}</span>}
                      {plan.time && <span>, {plan.time}</span>}
                      {plan.endTime && <span>–{plan.endTime}</span>}
                    </div>
                    <button
                      className="existing-plan-remove"
                      onClick={() => removeExistingPlan(i)}
                      type="button"
                      aria-label="Remove plan"
                    >×</button>
                  </div>
                ))}
              </div>
              <div className="add-plan-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="planTitle">Event name</label>
                  <input
                    id="planTitle"
                    type="text"
                    className="input-field"
                    placeholder="e.g. Wedding, College Event"
                    value={newPlan.title}
                    onChange={(e) => setNewPlan(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="add-plan-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="planDate">Date</label>
                    <input
                      id="planDate"
                      type="date"
                      className="input-field"
                      value={newPlan.date}
                      onChange={(e) => setNewPlan(prev => ({ ...prev, date: e.target.value }))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="planTime">Start time</label>
                    <input
                      id="planTime"
                      type="time"
                      className="input-field"
                      value={newPlan.time}
                      onChange={(e) => setNewPlan(prev => ({ ...prev, time: e.target.value }))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="planEndTime">End time</label>
                    <input
                      id="planEndTime"
                      type="time"
                      className="input-field"
                      value={newPlan.endTime}
                      onChange={(e) => setNewPlan(prev => ({ ...prev, endTime: e.target.value }))}
                    />
                  </div>
                </div>
                <button
                  className="btn-secondary"
                  onClick={addExistingPlan}
                  disabled={!newPlan.title}
                  type="button"
                >
                  + Add Event
                </button>
              </div>
            </div>
          )}

          {/* Step 8: Transport */}
          {currentStep === 7 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">How will you get around?</h2>
              <p className="step-desc">Optional — helps us plan distances and routes</p>
              <div className="option-grid">
                {transportOptions.map(opt => (
                  <button
                    key={opt}
                    className={`option-btn ${formData.transport === opt ? 'option-btn-active' : ''}`}
                    onClick={() => updateField('transport', opt)}
                    type="button"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 9: Detail Level */}
          {currentStep === 8 && (
            <div className="step-card fade-in-up">
              <h2 className="step-title">How detailed should your itinerary be?</h2>
              <p className="step-desc">Choose the level of detail you'd like</p>
              <div className="pace-options">
                {detailOptions.map(opt => (
                  <button
                    key={opt.value}
                    className={`pace-card ${formData.itineraryDetail === opt.value ? 'pace-card-active' : ''}`}
                    onClick={() => updateField('itineraryDetail', opt.value)}
                    type="button"
                  >
                    <span className="pace-label">{opt.value}</span>
                    <span className="pace-desc">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="plan-nav">
          <button
            className="btn-secondary"
            onClick={goBack}
            disabled={currentStep === 0}
            type="button"
          >
            <ChevronLeft size={18} /> Back
          </button>

          {currentStep < steps.length - 1 ? (
            <button
              className="btn-primary"
              onClick={goNext}
              disabled={!canProceed()}
              type="button"
            >
              Next <ChevronRight size={18} />
            </button>
          ) : (
            <button
              className="btn-primary plan-create-btn"
              onClick={handleCreate}
              disabled={!canProceed() || isCreating}
              type="button"
            >
              {isCreating ? (
                <span className="plan-creating">Creating...</span>
              ) : (
                <>
                  <Compass size={18} />
                  Create My Trip
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <style>{`
        .plan-page {
          min-height: 80vh;
        }

        .plan-container {
          max-width: 740px;
          padding-top: 3rem;
          padding-bottom: 4rem;
        }

        .plan-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .plan-title {
          font-family: var(--font-heading);
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        @media (min-width: 768px) {
          .plan-title {
            font-size: 2.5rem;
          }
        }

        .plan-subtitle {
          color: var(--color-text-secondary);
          font-size: 1rem;
        }

        /* Progress */
        .plan-progress {
          margin-bottom: 2.5rem;
        }

        .plan-progress-bar {
          height: 3px;
          background: var(--color-border-light);
          border-radius: 100px;
          overflow: hidden;
          margin-bottom: 1rem;
        }

        .plan-progress-fill {
          height: 100%;
          background: var(--color-olive);
          transition: width 0.4s ease;
          border-radius: 100px;
        }

        .plan-progress-steps {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .plan-step-dot {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 2px solid var(--color-border);
          background: var(--color-surface);
          color: var(--color-text-tertiary);
          font-size: 0.72rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .plan-step-dot.active {
          border-color: var(--color-olive);
          background: var(--color-olive);
          color: white;
        }

        .plan-step-dot.completed {
          border-color: var(--color-olive);
          background: var(--color-olive-bg);
          color: var(--color-olive);
        }

        .plan-step-label {
          font-size: 0.82rem;
          color: var(--color-text-tertiary);
          text-align: center;
        }

        /* Step Content */
        .step-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
          padding: 2rem 1.5rem;
        }

        @media (min-width: 768px) {
          .step-card {
            padding: 2.5rem 2rem;
          }
        }

        .step-title {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          margin-bottom: 0.5rem;
        }

        .step-desc {
          color: var(--color-text-secondary);
          font-size: 0.92rem;
          margin-bottom: 1.75rem;
        }

        .step-note {
          color: var(--color-text-secondary);
          font-size: 0.92rem;
          font-style: italic;
          padding: 1.5rem;
          background: var(--color-bg-alt);
          border-radius: var(--radius-md);
        }

        /* Destination Select */
        .dest-select-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
        }

        @media (min-width: 640px) {
          .dest-select-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .dest-select-card {
          position: relative;
          border: 2px solid var(--color-border-light);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          background: none;
          padding: 0;
          text-align: left;
          transition: all var(--transition-fast);
        }

        .dest-select-card:hover {
          border-color: var(--color-olive);
        }

        .dest-select-active {
          border-color: var(--color-olive);
          box-shadow: 0 0 0 3px rgba(61, 90, 62, 0.15);
        }

        .dest-select-img {
          width: 100%;
          aspect-ratio: 3 / 2;
          object-fit: cover;
        }

        .dest-select-info {
          padding: 0.6rem 0.75rem;
        }

        .dest-select-name {
          display: block;
          font-weight: 600;
          font-size: 0.88rem;
        }

        .dest-select-country {
          font-size: 0.78rem;
          color: var(--color-text-secondary);
        }

        .dest-select-check {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--color-olive);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Date inputs */
        .date-mode-tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .date-mode-tab {
          padding: 0.5rem 1rem;
          border: 1.5px solid var(--color-border);
          border-radius: 100px;
          background: var(--color-surface);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          color: var(--color-text-secondary);
        }

        .date-mode-active {
          background: var(--color-olive);
          border-color: var(--color-olive);
          color: white;
        }

        .date-inputs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .duration-input {
          max-width: 250px;
        }

        .duration-counter {
          display: flex;
          align-items: center;
          gap: 0;
          border: 1.5px solid var(--color-border);
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .duration-btn {
          width: 48px;
          height: 48px;
          border: none;
          background: var(--color-bg-alt);
          font-size: 1.25rem;
          color: var(--color-text);
          cursor: pointer;
          transition: background var(--transition-fast);
        }

        .duration-btn:hover {
          background: var(--color-border);
        }

        .duration-num {
          flex: 1;
          text-align: center;
          border: none;
          outline: none;
          font-size: 1.15rem;
          font-weight: 600;
          background: var(--color-surface);
          color: var(--color-text);
          -moz-appearance: textfield;
        }

        .duration-num::-webkit-inner-spin-button,
        .duration-num::-webkit-outer-spin-button {
          -webkit-appearance: none;
        }

        /* Option grid (purpose, interests, transport) */
        .option-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .option-btn {
          padding: 0.6rem 1.15rem;
          border: 1.5px solid var(--color-border);
          border-radius: 100px;
          background: var(--color-surface);
          font-size: 0.88rem;
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .option-btn:hover {
          border-color: var(--color-olive);
          color: var(--color-olive);
        }

        .option-btn-active {
          background: var(--color-olive);
          border-color: var(--color-olive);
          color: white;
        }

        .option-btn-active:hover {
          background: var(--color-olive-light);
          color: white;
        }

        .surprise-btn {
          margin-top: 1.25rem;
          background: none;
          border: none;
          color: var(--color-terracotta);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.5rem 0;
          transition: color var(--transition-fast);
        }

        .surprise-btn:hover {
          color: var(--color-terracotta-light);
        }

        /* Budget */
        .budget-type-toggle {
          display: flex;
          gap: 0.5rem;
          margin-top: 1.25rem;
        }

        .budget-type-btn {
          padding: 0.5rem 1rem;
          border: 1.5px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          font-size: 0.85rem;
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .budget-type-active {
          border-color: var(--color-olive);
          background: var(--color-olive-bg);
          color: var(--color-olive);
        }

        /* Pace options */
        .pace-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .pace-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          padding: 1.15rem 1.25rem;
          border: 1.5px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .pace-card:hover {
          border-color: var(--color-olive);
        }

        .pace-card-active {
          border-color: var(--color-olive);
          background: var(--color-olive-bg);
        }

        .pace-label {
          font-weight: 600;
          font-size: 0.95rem;
          margin-bottom: 0.2rem;
        }

        .pace-desc {
          font-size: 0.85rem;
          color: var(--color-text-secondary);
        }

        /* Existing plans */
        .existing-plans {
          margin-bottom: 1.5rem;
        }

        .existing-plan-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background: var(--color-bg-alt);
          border-radius: var(--radius-md);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .existing-plan-remove {
          background: none;
          border: none;
          font-size: 1.25rem;
          color: var(--color-text-tertiary);
          cursor: pointer;
          padding: 0 0.25rem;
        }

        .existing-plan-remove:hover {
          color: var(--color-terracotta);
        }

        .add-plan-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .add-plan-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0.75rem;
        }

        @media (max-width: 640px) {
          .add-plan-row {
            grid-template-columns: 1fr;
          }
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-label {
          font-size: 0.82rem;
          font-weight: 500;
          color: var(--color-text-secondary);
        }

        /* Navigation */
        .plan-nav {
          display: flex;
          justify-content: space-between;
          margin-top: 2rem;
          gap: 1rem;
        }

        .plan-create-btn {
          font-size: 1rem;
          padding: 0.85rem 2rem;
        }

        .plan-creating {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .plan-nav button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          transform: none;
        }
      `}</style>
    </main>
  );
}
