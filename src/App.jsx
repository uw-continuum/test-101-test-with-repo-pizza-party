import { useState } from 'react';
import './index.css';
import PizzaOrderForm from './PizzaOrderForm';
import PizzaReceipt from './PizzaReceipt';

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Cheese',
    size: 'medium',
  });

  const handleSubmit = () => {
    if (!formData.name) {
      alert('Please enter a name first!');
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <div className='w-full min-h-screen bg-slate-50 p-6 flex flex-col items-center'>
      <h1 className='text-4xl font-black text-center mb-12 text-orange-600 uppercase tracking-widest'>
        🍕 Pizza Party!
      </h1>

      <div className='flex flex-col md:flex-row gap-8 items-stretch justify-center w-full max-w-5xl'>
        <div className='flex-1'>
          {!isSubmitted ? (
            <PizzaOrderForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
            />
          ) : (
            <div className='h-full flex flex-col items-center justify-center p-8 bg-white border-2 border-green-100 rounded-2xl shadow-sm text-center'>
              <div className='text-6xl mb-4 text-green-500'>✅</div>
              <h2 className='text-2xl font-bold text-slate-900'>Order Sent!</h2>
              <p className='text-slate-500 mt-2'>
                The kitchen is firing up your {formData.type} pizza.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className='mt-6 text-orange-600 font-bold hover:underline'
              >
                Place another order
              </button>
            </div>
          )}
        </div>

        <div className='flex-1'>
          <PizzaReceipt formData={formData} />
        </div>
      </div>
    </div>
  );
}

export default App;
