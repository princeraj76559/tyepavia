import { Keyboard, Target, BrainCircuit, ChartNoAxesCombined, Minus, ArrowRight, CircleUserRound, Heart, X } from "lucide-react";
import {TypingContextData} from "../TypingContext";
import { useContext } from "react";


const About = () => {
    const GlobalData = useContext(TypingContextData)
    const closeAboutSection = () =>{
        GlobalData.setAboutSection(false)
    }
    return (
        <div className="hidden text-white shadow-sm shadow-[hsl(142,100%,50%)] rounded-2xl mb-8 py-4 px-16 max-w-5xl m-auto sm:flex flex-col items-center gap-4 absolute bg-black z-100 top-15">
            <div>
                <h1 className="text-[hsl(142,100%,50%)] text-3xl flex items-center cursor-pointer">
                    <Keyboard size={36} strokeWidth={1.25} className="mr-2 mt-1" />
                    <span className="text-white">About Type</span>
                    Avia
                </h1>
            </div>
            <X className="absolute right-4 text-gray-400" onClick={closeAboutSection}/>
            <div className="flex flex-col items-center max-w-2xl">
                <Keyboard size={120} strokeWidth={0.5} color="hsl(142,100%,50%)" className="mx-auto" />
                <h2 className="text-3xl">Type <span className="text-[hsl(142,100%,50%)]">Faster</span>. Improve <span className="text-[hsl(142,100%,50%)]">Smarter</span>.</h2>
                <p className="text-xl text-justify my-2 font-light">TypeAvia is an AI-powered typing analyzer and trainer designed to help you improve your typing speed and accuracy, and consistency through real-time feedback and personalized practice.</p>
            </div>
            <div className="flex justify-around items-center w-full max-w-2xl pb-4 border-b border-b-gray-800">
                <div className="flex flex-col items-center gap-2 px-2">
                    <BrainCircuit size={80} strokeWidth={0.5} color="hsl(142,100%,50%)"/>
                    <h3 className="text-lg font-bold">Analyze</h3>
                    <p className="text-center">Get real-time insights on your performance.</p>
                </div>
                <div className="flex flex-col items-center gap-2 border-l-2 border-gray-600 px-2">
                    <Target size={80} strokeWidth={0.5} color="hsl(142,100%,50%)"/>
                    <h3 className="text-lg font-bold">Target</h3>
                    <p className="text-center">AI-generated content tailored to your level.</p>
                </div>
                <div className="flex flex-col items-center gap-2 border-l-2 border-gray-600 px-2">
                    <ChartNoAxesCombined size={80} strokeWidth={0.5} color="hsl(142,100%,50%)"/>
                    <h3 className="text-lg font-bold">Improve</h3>
                    <p className="text-center">Track progress and build better typing habits.</p>
                </div>
            </div>
            <div className="flex flex-col items-center">
                <button className="border border-[hsl(142,100%,50%)] px-4 py-1 text-lg rounded-xl flex items-center gap-2">
                    <CircleUserRound size={24} color="hsl(142,100%,50%)" />
                    Developer
                    <ArrowRight color="hsl(142,100%,50%)"/>
                </button>
                <p className="text-sm">Learn more about the developer behind TypeAvia.</p>
            </div>
            <p className="flex gap-1">Made with <Heart color="hsl(142,100%,50%)" /> to help you become a better typist everyday.</p>

        </div>
    );
}

export default About;