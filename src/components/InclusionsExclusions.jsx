import React from 'react';
import { Plus, Trash2, Check, X } from 'lucide-react';

function InclusionsExclusions({ inclusions, setInclusions, exclusions, setExclusions }) {
  const addInclusion = () => {
    setInclusions([...inclusions, '']);
  };

  const removeInclusion = (index) => {
    if (inclusions.length > 1) {
      setInclusions(inclusions.filter((_, i) => i !== index));
    }
  };

  const updateInclusion = (index, value) => {
    const updated = [...inclusions];
    updated[index] = value;
    setInclusions(updated);
  };

  const addExclusion = () => {
    setExclusions([...exclusions, '']);
  };

  const removeExclusion = (index) => {
    if (exclusions.length > 1) {
      setExclusions(exclusions.filter((_, i) => i !== index));
    }
  };

  const updateExclusion = (index, value) => {
    const updated = [...exclusions];
    updated[index] = value;
    setExclusions(updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Inclusions & Exclusions</h2>
        <p className="text-gray-600">Specify what is included and excluded in the tour package</p>
      </div>

      {/* Inclusions */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Inclusion <span className="text-primary">Summary</span></h3>
          <button
            onClick={addInclusion}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Item</span>
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200">
          <div className="grid grid-cols-2 gap-0">
            <div className="table-header-purple text-center">Item</div>
            <div className="table-header-purple text-center">Actions</div>
          </div>

          {inclusions.map((inclusion, index) => (
            <div key={index} className="grid grid-cols-2 gap-0 border-b border-gray-200">
              <div className="table-row-purple p-3 flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                <input
                  type="text"
                  className="input-field text-sm flex-1"
                  placeholder="e.g., Accommodation in 4-star hotels"
                  value={inclusion}
                  onChange={(e) => updateInclusion(index, e.target.value)}
                />
              </div>
              <div className="table-row-purple p-3 text-center">
                {inclusions.length > 1 && (
                  <button
                    onClick={() => removeInclusion(index)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors inline-flex"
                    title="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <p className="text-sm text-green-800">
            <strong>Examples:</strong> Hotel accommodation, Daily breakfast, Airport transfers, 
            Sightseeing tours, Entry fees, English-speaking guide
          </p>
        </div>
      </div>

      {/* Exclusions */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Exclusion <span className="text-primary">Summary</span></h3>
          <button
            onClick={addExclusion}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Item</span>
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200">
          <div className="grid grid-cols-2 gap-0">
            <div className="table-header-purple text-center">Item</div>
            <div className="table-header-purple text-center">Actions</div>
          </div>

          {exclusions.map((exclusion, index) => (
            <div key={index} className="grid grid-cols-2 gap-0 border-b border-gray-200">
              <div className="table-row-purple p-3 flex items-center gap-2">
                <X className="h-4 w-4 text-red-600 flex-shrink-0" />
                <input
                  type="text"
                  className="input-field text-sm flex-1"
                  placeholder="e.g., International airfare"
                  value={exclusion}
                  onChange={(e) => updateExclusion(index, e.target.value)}
                />
              </div>
              <div className="table-row-purple p-3 text-center">
                {exclusions.length > 1 && (
                  <button
                    onClick={() => removeExclusion(index)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors inline-flex"
                    title="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-red-50 rounded-lg">
          <p className="text-sm text-red-800">
            <strong>Examples:</strong> International flights, Travel insurance, Personal expenses, 
            Optional activities, Visa fees, Tips and gratuities
          </p>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-primary font-medium">
          <strong>Tip:</strong> Be specific and clear about what is included and excluded to avoid confusion.
        </p>
      </div>
    </div>
  );
}

export default InclusionsExclusions;
