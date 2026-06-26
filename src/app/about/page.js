'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  // PUNTO 4: PÁGINA ABOUT
  // Completar la presentación personal, la interacción de la imagen
  // y el listado de personajes favoritos solicitado en la consigna.
  const [showImage, setShowImage] = useState(false);

  const personajes = [
    {
      id: 1,
      name: 'Rick Sanchez',
      visualizations: '2'
    },
    {
      id: 2,
      name: 'Morty Smith',
      visualizations: '1'
    },
      {
      id: 3,
      name: 'Spiderman',
      visualizations: '7'
    },
     {
      id: 4,
      name: 'Gojo Satoru',
      visualizations: '6'
    },
     {
      id: 5,
      name: 'Mads Mikelsen',
      visualizations: '4'
    }
  ];

  const personajesFavoritos = personajes.filter((personaje) => personaje.visualizations > 3);

  return (
    <main className='mx-auto max-w-5xl px-6 py-16'>
      <div className='grid grid-cols-1 gap-10 md:grid-cols-2'>
        <section className='min-h-80 rounded-3xl border border-white/10 bg-panel/50 p-8'>
        <h1 className='mb-4 text-3xl font-extrabold tracking-tight text-mist md:text-4xl lg:text-5xl'>
            Spider-man?
          </h1>
          <p className='text-haze'>
            Hola, soy Spider-man, Rick me trajo a su multiversop ara que lo ayude a limpiar una plaga de aranas en un planeta. Me parece que se confundio de persona....     
            </p>
            <ul>
              {personajesFavoritos.map((personaje) => ( <li key={personaje.id} className=' text-haze bg-black rounded-full px-4 py-4 my-2 bg-opacity-30'>
                 
                  <span > {personaje.name} - {personaje.visualizations} veces</span>
                </li>
              ))}
            </ul>
            <Link href='https://www.instagram.com/spiderman/' className='text-mist hover:text-red-500 py-10'>
              Instagram
            </Link>
          </section>
          
        <section className='rounded-3xl border border-white/10 bg-panel/50 p-8'>
          <div className='relative overflow-hidden rounded-3xl flex h-full items-center justify-center'>
            {showImage ? (
              <Image
                src='/Spidermanpfp.jpg'
                fill
                alt='Spiderman'
                className='object-contain rounded-2xl border'
              />
            ) : (
              <div className='flex h-full items-center justify-center'>
                <button
                  type='button'
                  onClick={() => setShowImage(true)}
                  className='rounded-full bg-mist px-6 py-3 text-sm font-semibold text-black'
                >
                  Ver imagen
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
