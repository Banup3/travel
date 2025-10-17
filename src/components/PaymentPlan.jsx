import React from 'react';
import { Plus, Trash2, DollarSign, Calendar, CreditCard } from 'lucide-react';

function PaymentPlan({ paymentPlan, setPaymentPlan }) {
  const addInstallment = () => {
    const newInstallment = {
      id: Date.now(),
      amount: '',
      dueDate: '',
      description: ''
    };
    setPaymentPlan({
      ...paymentPlan,
      installments: [...paymentPlan.installments, newInstallment]
    });
  };

  const removeInstallment = (id) => {
    if (paymentPlan.installments.length > 1) {
      setPaymentPlan({
        ...paymentPlan,
        installments: paymentPlan.installments.filter(inst => inst.id !== id)
      });
    }
  };

  const updateInstallment = (id, field, value) => {
    setPaymentPlan({
      ...paymentPlan,
      installments: paymentPlan.installments.map(inst =>
        inst.id === id ? { ...inst, [field]: value } : inst
      )
    });
  };

  const updatePaymentField = (field, value) => {
    setPaymentPlan({ ...paymentPlan, [field]: value });
  };

  const calculateTotalInstallments = () => {
    return paymentPlan.installments.reduce((sum, inst) => {
      return sum + (parseFloat(inst.amount) || 0);
    }, 0);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Payment Plan</h2>
        <p className="text-gray-600">Define the payment structure for the tour package</p>
      </div>

      {/* Total Amount with Arrow Box */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Payment <span className="text-primary">Plan</span></h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="arrow-box flex-1">
              <p className="text-sm text-gray-600 font-semibold">Total Amount</p>
            </div>
            <div className="flex-1">
              <p className="text-lg font-bold text-gray-900">
                {paymentPlan.currency} {parseFloat(paymentPlan.totalAmount || 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">For 3 Pax (Inclusive Of GST)</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="arrow-box flex-1">
              <p className="text-sm text-gray-600 font-semibold">TCS</p>
            </div>
            <div className="flex-1">
              <p className="text-lg font-bold text-gray-900">Not Collected</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">
              <DollarSign className="inline h-4 w-4 mr-2" />
              Total Amount *
            </label>
            <input
              type="number"
              className="input-field"
              placeholder="e.g., 50000"
              value={paymentPlan.totalAmount}
              onChange={(e) => updatePaymentField('totalAmount', e.target.value)}
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="label">Currency</label>
            <select
              className="input-field"
              value={paymentPlan.currency}
              onChange={(e) => updatePaymentField('currency', e.target.value)}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
              <option value="AED">AED (د.إ)</option>
              <option value="AUD">AUD (A$)</option>
              <option value="CAD">CAD (C$)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Installments */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">Payment Installments</h3>
        <button
          onClick={addInstallment}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Installment</span>
        </button>
      </div>

      {/* Installment Table */}
      <div className="card overflow-hidden p-0">
        <div className="grid grid-cols-4 gap-0">
          <div className="table-header-purple text-center">Installment</div>
          <div className="table-header-purple text-center">Amount</div>
          <div className="table-header-purple text-center">Due Date</div>
          <div className="table-header-purple text-center">Actions</div>
        </div>

        {paymentPlan.installments.map((installment, index) => (
          <div key={installment.id} className="grid grid-cols-4 gap-0 border-b border-gray-200">
            <div className="table-row-purple p-4 text-center">
              <span className="font-semibold">Installment {index + 1}</span>
            </div>
            <div className="table-row-purple p-3">
              <input
                type="number"
                className="input-field text-sm"
                placeholder="Amount"
                value={installment.amount}
                onChange={(e) => updateInstallment(installment.id, 'amount', e.target.value)}
                min="0"
                step="0.01"
              />
            </div>
            <div className="table-row-purple p-3">
              <input
                type="date"
                className="input-field text-sm"
                value={installment.dueDate}
                onChange={(e) => updateInstallment(installment.id, 'dueDate', e.target.value)}
              />
              <input
                type="text"
                className="input-field text-sm mt-2"
                placeholder="e.g., Initial Payment"
                value={installment.description}
                onChange={(e) => updateInstallment(installment.id, 'description', e.target.value)}
              />
            </div>
            <div className="table-row-purple p-3 text-center">
              {paymentPlan.installments.length > 1 && (
                <button
                  onClick={() => removeInstallment(installment.id)}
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

      {/* Payment Summary */}
      <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
        <h4 className="text-lg font-bold text-gray-900 mb-3">Payment Summary</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Total Package Cost</p>
            <p className="text-2xl font-bold text-gray-900">
              {paymentPlan.currency} {parseFloat(paymentPlan.totalAmount || 0).toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Installments</p>
            <p className="text-2xl font-bold text-primary">
              {paymentPlan.currency} {calculateTotalInstallments().toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Remaining Balance</p>
            <p className={`text-2xl font-bold ${
              (parseFloat(paymentPlan.totalAmount || 0) - calculateTotalInstallments()) === 0 
                ? 'text-green-600' 
                : 'text-orange-600'
            }`}>
              {paymentPlan.currency} {(parseFloat(paymentPlan.totalAmount || 0) - calculateTotalInstallments()).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-primary font-medium">
          <strong>Tip:</strong> Ensure the sum of all installments equals the total package cost.
        </p>
      </div>
    </div>
  );
}

export default PaymentPlan;
