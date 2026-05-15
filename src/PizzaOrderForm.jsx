export default function PizzaOrderForm({ formData, setFormData, onSubmit }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className='h-full flex flex-col p-8 border-2 border-gray-100 rounded-2xl bg-white shadow-sm transition-all hover:shadow-md text-slate-900'>
      <h2 className='text-xl font-bold mb-6 text-slate-900'>
        Customize Your Pie
      </h2>

      <div className='space-y-6 flex-1 text-slate-900'>
        {/* Name Input */}
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='name'
            className='text-sm font-semibold text-slate-600'
          >
            Customer Name
          </label>
          <input
            type='text'
            id='name'
            name='name'
            value={formData.name}
            onChange={handleChange}
            placeholder='Enter name...'
            className='w-full border-2 border-gray-200 p-3 rounded-xl outline-none focus:border-orange-500 bg-white text-slate-900 placeholder:text-slate-400 font-sans'
          />
        </div>

        {/* Pizza Type */}
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='type'
            className='text-sm font-semibold text-slate-600'
          >
            Select Topping
          </label>
          <select
            name='type'
            id='type'
            value={formData.type}
            onChange={handleChange}
            className='w-full border-2 border-gray-200 p-3 rounded-xl outline-none bg-white text-slate-900 font-sans appearance-none'
          >
            <option value='Cheese' className='text-slate-900'>
              Classic Cheese
            </option>
            <option value='Pepperoni' className='text-slate-900'>
              Pepperoni
            </option>
            <option value='Sausage' className='text-slate-900'>
              Italian Sausage
            </option>
            <option value='Veggie' className='text-slate-900'>
              Garden Veggie
            </option>
          </select>
        </div>

        {/* Size Radio Group */}
        <fieldset className='border-2 border-gray-50 p-4 rounded-xl'>
          <legend className='px-2 text-xs font-bold uppercase tracking-widest text-orange-500'>
            Pick a Size
          </legend>
          <div className='flex flex-col gap-3 mt-2'>
            {['small', 'medium', 'large'].map((s) => (
              <label
                key={s}
                className='flex items-center gap-3 cursor-pointer group'
              >
                <input
                  type='radio'
                  name='size'
                  value={s}
                  checked={formData.size === s}
                  onChange={handleChange}
                  className='w-5 h-5 accent-orange-500 cursor-pointer'
                />
                <span className='capitalize text-slate-700 group-hover:text-orange-600 font-medium transition-colors'>
                  {s}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <button
        type='button'
        className='mt-8 w-full bg-orange-500 text-white py-4 rounded-xl font-black uppercase tracking-wider hover:bg-orange-600 active:scale-95 transition-all shadow-lg shadow-orange-100'
        onClick={onSubmit}
      >
        Complete Order
      </button>
    </form>
  );
}
