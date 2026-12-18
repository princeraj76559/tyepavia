import { useContext, useEffect, useState } from "react";
import { Zap, TriangleAlert, Crosshair, RotateCcw, ArrowRight, BrainCircuit } from 'lucide-react'
import Tile from './Tile';
import LetterTile from './LetterTile';
import { useLocation, useNavigate } from "react-router-dom";
import { TypingContextData } from "../TypingContext";

import { GoogleGenAI } from "@google/genai";
import axios from 'axios';

const Result = () => {
    const GlobalData=useContext(TypingContextData)
    // const [result, setResult] = useState({ "WPM": 0, "Accuracy": 0, "Incorrect": 0, "IncorrectLetters": [] })
    const[errorKeys, setErrorKeys] = useState([])
    const navigate=useNavigate()
    const location = useLocation()
    const {WPM, Accuracy, Incorrect, IncorrectLetters} = location.state || {WPM: 0, Accuracy: 0, Incorrect: 0, IncorrectLetters:[]}
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

    useEffect(()=>{if (WPM==0 || Number.isNaN(WPM)) navigate("/")},[])

    useEffect(()=>{
        if (IncorrectLetters.length>0){
        setErrorKeys(IncorrectLetters)}
    },[location])

    // useEffect(() => {
    //     console.log(JSON.stringify(IncorrectLetters))
    // }, [IncorrectLetters])

    const analyze = async () => {
        console.log("Analyzing with AI...")
        const request = `You are generating typing practice text for a typing improvement website.

            The user made mistakes mainly on these letters with their mistake count:${JSON.stringify(IncorrectLetters)}
                
            User typing stats:
            WPM: ${parseInt(WPM)}
            Accuracy: ${parseInt(Accuracy)}
                
            Generate a single paragraph for typing practice focused mainly on the weak letters and their combinations. The paragraph should naturally contain many occurrences of the weak letters while still sounding meaningful and readable.
                
            Rules:
            Return only plain text. No headings, numbering, markdown, explanations, newlines, curly apostrophes, brackets, hyphens, colons, or semicolons. Use only normal keyboard characters. Only commas, full stops, and straight apostrophes are allowed. Strictly keep the paragraph between 80 and 120 words.
        `
        try {
            const response = await axios.post("http://localhost:3000/analyze", {"prompt":request})
            console.log("Analyzation completed and new sentence is generated.")
            
            GlobalData.setContent([response.data])
            GlobalData.setTime(30); 
            GlobalData.setRemainingTime(GlobalData.time); 
            GlobalData.setHidden(false) 
            navigate("/")
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="text-white flex items-center flex-col gap-6 max-w-4xl m-auto">
            <h2 className="text-3xl font-bold">Test Complete</h2>
            <div className='flex gap-4'>
                <Tile logo={<Zap size={20} color="#44ff00"/>} num={parseInt(WPM)} text="WPM" />
                <Tile logo={<Crosshair size={20}/>} num={Number.isFinite(parseInt(Accuracy))?parseInt(Accuracy):0} text="Accuracy" />
                <Tile logo={<TriangleAlert size={20} color="red"/>} num={Incorrect} text="Errors" />
            </div>
            {IncorrectLetters.length>0 && <div className='rounded-2xl m-4 px-6 py-4 w-full flex flex-col items-center gap-2 bg-gray-900'>
                <h2 className="text-xl font-bold">Most Mistyped Keys</h2>
                <div className="flex flex-wrap">
                    {errorKeys.map((key, kid)=>{
                        if  (key.char!=" ")
                            return <LetterTile char={key.char} count={key.count} key={kid} />
                    })}
                    {/* <LetterTile/> */}
                </div>
            </div>}
            <div className="flex gap-1">
                <button className="bg-gray-900 hover:bg-gray-700 px-6 py-3 m-2 rounded-xl flex gap-2 items-center active:scale-95" onClick={()=>{navigate("/");}}><RotateCcw size={18}/>Retry Test</button>
                {/* <button className="bg-[hsl(142,100%,50%)] px-6 py-3 m-2 rounded-xl flex gap-2 items-center active:scale-95">New Test<ArrowRight size={18}/></button> */}
                {IncorrectLetters.length>0 && <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 m-2 rounded-xl flex gap-2 items-center active:scale-95" onClick={analyze}><BrainCircuit size={18}/>Analyze</button>}
            </div>
        </div>
    )
}

export default Result;