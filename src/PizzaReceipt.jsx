export default function PizzaReceipt({ formData }) {
  const { name, type, size } = formData;

  const prices = { small: 14, medium: 18, large: 22 };
  const currentPrice = prices[size] || 0;

  return (
    <div className='h-full flex flex-col bg-white p-8 shadow-2xl border-t-8 border-orange-500 rounded-b-2xl font-mono relative overflow-hidden min-h-[500px] text-slate-900'>
      <div className='absolute top-2 left-0 right-0 flex justify-around opacity-10'>
        {[...Array(8)].map((_, i) => (
          <div key={i} className='w-2 h-2 bg-black rounded-full' />
        ))}
      </div>

      <div className='text-center my-6'>
        <h1 className='text-3xl font-black uppercase italic tracking-tighter text-slate-900'>
          Order Summary
        </h1>
        <p className='text-[10px] text-slate-400 mt-1 uppercase font-sans'>
          Kitchen Copy • {new Date().toLocaleTimeString()}
        </p>
      </div>

      <div className='space-y-4 border-y-2 border-dashed py-6 border-gray-100 flex-1'>
        <div className='flex justify-between items-baseline'>
          <span className='text-xs uppercase text-slate-400 font-sans'>
            Guest Name
          </span>
          <span className='font-bold border-b border-gray-100 min-w-[100px] text-right text-slate-900'>
            {name || '---'}
          </span>
        </div>

        <div className='flex justify-between items-baseline'>
          <span className='text-xs uppercase text-slate-400 font-sans'>
            Item
          </span>
          <span className='font-bold text-slate-900'>{type} Pizza</span>
        </div>

        <div className='flex justify-between items-baseline'>
          <span className='text-xs uppercase text-slate-400 font-sans'>
            Size
          </span>
          <span className='font-bold uppercase text-orange-600'>{size}</span>
        </div>
      </div>

      <div className='mt-auto pt-6'>
        <div className='flex justify-between items-center mb-6'>
          <span className='text-sm font-bold uppercase text-slate-900'>
            Total Price:
          </span>
          <span className='text-3xl font-black text-slate-900'>
            ${currentPrice}.00
          </span>
        </div>

        <div className='bg-slate-50 p-4 rounded-lg text-center'>
          <p className='text-[10px] text-slate-400 leading-tight uppercase tracking-widest font-sans'>
            Thank you for your order! <br />
            pizzaparty.test
          </p>
        </div>
      </div>

      <div className='absolute bottom-0 left-0 right-0 h-2 flex overflow-hidden'>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className='min-w-[16px] h-4 bg-gray-50 rotate-45 translate-y-2 mx-[-2px] border-l border-gray-100'
          />
        ))}
      </div>
    </div>
  );
}
