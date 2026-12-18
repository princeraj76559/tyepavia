import { createContext, useContext } from "react";
import { useState } from "react";

export const TypingContextData = createContext();

const TypingContext = ({children}) =>{
    const [content, setContent] = useState([
        "In today's fast-paced digital world, the ability to type quickly and accurately has become an essential skill for students and professionals alike. Regular practice not only improves speed but also enhances focus, coordination, and overall productivity. By maintaining proper posture, keeping your eyes on the screen, and using all fingers efficiently, you can gradually build confidence and reduce errors. Consistency is the key to mastering typing, and even a few minutes of daily practice can lead to significant improvement over time.",

        "Learning to type efficiently is a valuable skill that improves productivity in both academic and professional environments. With consistent practice, your speed and accuracy will gradually increase, allowing you to focus more on ideas rather than the act of typing itself. Developing proper finger placement and maintaining a steady rhythm are essential habits that lead to long-term improvement.",

        "Technology continues to evolve at a rapid pace, transforming the way people communicate, work, and solve problems. As digital tools become more advanced, the ability to interact with them quickly and accurately becomes increasingly important. Practicing typing regularly not only enhances speed but also strengthens concentration and reduces the likelihood of errors.",

        "In a world driven by information and communication, typing has become one of the most fundamental skills for success. Whether you are writing code, drafting emails, or preparing documents, the ability to express your thoughts quickly can make a significant difference. By focusing on accuracy first and speed later, you can build a strong foundation that will support your progress over time.",

        "Consistency is the key to mastering any skill, and typing is no exception. Even short daily practice sessions can lead to noticeable improvement if done with focus and discipline. Paying attention to posture, minimizing unnecessary movements, and avoiding the habit of looking at the keyboard can help you develop muscle memory and achieve greater efficiency.",

        "Success in typing does not come from rushing but from maintaining a steady and controlled pace. As you become more comfortable with the keyboard, your fingers will naturally begin to move with greater confidence and precision. Over time, this balance of speed and accuracy will allow you to complete tasks more efficiently and with fewer mistakes."
    ])
    const [reset, setReset] = useState(false)
    const [time, setTime] = useState()
    const [remainingTime, setRemainingTime]=useState(time)
    const [hidden, setHidden]= useState()
    const [wpm, setWpm] = useState(0)
    const [accuracy, setAccuracy] = useState(0)
    const [aiText, setAiText] = useState("")
    const [AboutSection, setAboutSection]=useState(false)
    return(
            <TypingContextData.Provider value={{content, setContent, reset, setReset, hidden, setHidden, time, setTime, remainingTime, setRemainingTime, wpm, setWpm, accuracy, setAccuracy, aiText, setAiText, AboutSection, setAboutSection}}>
                {children}
            </TypingContextData.Provider>
    )
}

export default TypingContext;