// pages/index.tsx
import Image from 'next/image';
import { FC } from 'react';

const Home: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <header className="w-full text-center py-10 bg-blue-500 text-white">
        <h1 className="text-4xl font-bold">Welcome to My Website</h1>
        <p className="text-xl mt-2">A simple Next.js app with TypeScript and Tailwind CSS</p>
      </header>
      <main className="flex flex-col items-center space-y-6 mt-12">
        <Image src="/cat.jpeg" alt="Front Image" width={200} height={100} className="rounded-lg" />
        <p className="text-lg text-gray-700">
          This is a basic example of a Next.js 15 website with pages like Home, About, and Contact.
        </p>
      </main>
    </div>
  );
};

export default Home;
