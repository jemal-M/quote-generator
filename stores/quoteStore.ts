import {create} from 'zustand';
interface QuoteState{
    quote:any,
    setQuote:(newQuote:String)=>void;
}

export const useQuoteStore=create<QuoteState>((set)=>({
    quote:"Dream it do it",
    setQuote:(newQuote)=>set({quote:newQuote})
}))