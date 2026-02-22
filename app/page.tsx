"use client";
import usetState, { useState } from 'react'
import QuotaCard from '@/components/QuotaCard';
import { useQuoteStore } from '@/stores/quoteStore';
import { quotes } from '@/lib/quotes';

export default function Home(){
 const {quote,setQuote}=useQuoteStore()

  const generateQuote=()=>{
    const randomIndex=Math.floor(Math.random()*quotes.length);
    setQuote(quotes[randomIndex]);
  }
  return (
    <main className='min-h-screen flex text-col items-center justify-center bg-gray-100 p-4'>
    <h1 className='text-3xl font-bold mb-6'>
Random Quote Generator
    </h1>
    <QuotaCard quota={quote} />
    <button onClick={generateQuote} className='mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700'>
      Generate  A New Quote
    </button>
    </main>
  );
}