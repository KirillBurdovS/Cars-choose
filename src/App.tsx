import React from 'react';

type CarType = {
  id: number;
  title: string;
  description: string;
  type: 'sedan' | 'suv' | 'luxury';
};

export default function App() {
  const cars: CarType[] = [
    {
      id: 1,
      title: "SEDANS",
      description: "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.",
      type: "sedan"
    },
    {
      id: 2,
      title: "SUVS",
      description: "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.",
      type: "suv"
    },
    {
      id: 3,
      title: "LUXURY",
      description: "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.",
      type: "luxury"
    },
  ];

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <div className="max-w-[900px] w-full grid grid-cols-1 md:grid-cols-3 rounded-xl overflow-hidden shadow-xl">
        {cars.map(car => (
          <div 
            key={car.id} 
            className={`
              p-12 flex flex-col gap-6 
              ${car.type === 'sedan' ? 'bg-sedan hover:bg-sedan-dark' : ''}
              ${car.type === 'suv' ? 'bg-suv hover:bg-suv-dark' : ''}
              ${car.type === 'luxury' ? 'bg-luxury hover:bg-luxury-dark' : ''}
            `}
          >
            <div className="w-12 h-12 bg-white/30 rounded-full"></div>
            <h2 className="text-3xl font-bold text-white uppercase">{car.title}</h2>
            
            <p className="text-white leading-relaxed">
              {car.description}
            </p>
            
            <button className={`
              mt-4 px-6 py-3 rounded-full 
              bg-white text-black
              border-2 border-white
              hover:bg-transparent hover:text-white
              transition-colors duration-300
              font-medium
            `}>
              Learn More
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}