// src/Dashboard.jsx (User provides their name for personalization)
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import {
    FaYoutube, FaBook, FaInstagram, FaQuoteRight, FaLightbulb, FaGamepad, FaUserMd, FaStar,
    FaSmile, FaUser, FaRobot, FaPaperPlane, FaTimes, FaComments, FaSignOutAlt
} from 'react-icons/fa';

// --- Define context questions asking for USER'S name ---
const contextQuestions = [
    { key: 'userName', question: "What name would you like me to call you?" }, // Ask for user's name
    { key: 'course', question: "What course are you currently pursuing?" },
    { key: 'diagnosis', question: "Is there any mental health condition you've been diagnosed with? (Okay to say 'prefer not to say' or 'none')" },
    { key: 'fears', question: "What fears you the most right now regarding your studies or well-being?" },
    { key: 'happiness', question: "What activities or thoughts tend to make you feel happy or content?" },
    { key: 'depressionTriggers', question: "What situations or thoughts tend to make you feel particularly down or depressed?" }
];

// --- ChatBot Component ---
function ChatBot({ isOpen, onClose }) {
    const [messages, setMessages] = useState([{ type: 'bot', content: "Hello! I'm SoulHeal AI. To give you the best support, I can ask a few optional questions to understand you better." }]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // --- Updated State for Personalization ---
    const [isGatheringContext, setIsGatheringContext] = useState(false);
    const [currentContextQuestionIndex, setCurrentContextQuestionIndex] = useState(0);
    // Store user's name in context details
    const [userContextDetails, setUserContextDetails] = useState({
        userName: '', // Key to store user's preferred name
        course: '',
        diagnosis: '',
        fears: '',
        happiness: '',
        depressionTriggers: ''
    });
    const [hasProvidedContext, setHasProvidedContext] = useState(false);
    // Removed chatbotPreferredName state
    // --- End Personalization State ---

    const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); };

    useEffect(() => { if (isOpen) { setTimeout(scrollToBottom, 100); } }, [messages, isOpen]);

    useEffect(() => {
        if (isOpen && !hasProvidedContext && messages.length === 1) {
            setMessages(prev => [...prev, { type: 'bot', content: "Would you like to answer some questions so I can personalize my responses? Type 'yes' or just ask your question." }]);
        }
    }, [isOpen, hasProvidedContext]);

    const startContextGathering = () => {
        setIsGatheringContext(true);
        setCurrentContextQuestionIndex(0);
        // Reset context details
        setUserContextDetails({ userName: '', course: '', diagnosis: '', fears: '', happiness: '', depressionTriggers: '' });
        setMessages(prev => [...prev, { type: 'bot', content: contextQuestions[0].question }]);
    };

    const handleContextAnswer = (answer) => {
        const currentKey = contextQuestions[currentContextQuestionIndex].key;
        const nextIndex = currentContextQuestionIndex + 1;

        // Update context state (includes userName now)
        const updatedDetails = { ...userContextDetails, [currentKey]: answer };
        setUserContextDetails(updatedDetails);

        if (nextIndex < contextQuestions.length) {
            setCurrentContextQuestionIndex(nextIndex);
            setMessages(prev => [...prev, { type: 'bot', content: contextQuestions[nextIndex].question }]);
        } else {
            setIsGatheringContext(false);
            setHasProvidedContext(true);
            // Confirmation message uses the name the user provided
            const userName = updatedDetails.userName || "there"; // Use name or fallback
            setMessages(prev => [...prev, { type: 'bot', content: `Thanks for sharing, ${userName}! I'll keep this in mind. What's on your mind now?` }]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedInput = input.trim();
        if (!trimmedInput || isLoading) return;

        const userMessage = { type: 'user', content: trimmedInput };
        setMessages(prev => [...prev, userMessage]);
        setInput('');

        if (isGatheringContext) {
            handleContextAnswer(trimmedInput);
            return;
        }

        if (!hasProvidedContext && trimmedInput.toLowerCase() === 'yes') {
            startContextGathering();
            return;
        }

        setIsLoading(true);
        try {
            const backendUrl = 'http://localhost:5001';
            // Send context (which includes userName) to backend
            const response = await axios.post(`${backendUrl}/api/chat`, {
                message: trimmedInput,
                context: hasProvidedContext ? userContextDetails : null
            });

            const botMessage = { type: 'bot', content: response.data.reply };
            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            console.error("Chat API Error:", error.response ? error.response.data : error.message);
            const errorMessage = { type: 'bot', content: error.response?.data?.message || "Sorry, I couldn't connect. Please try again later." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };


    if (!isOpen) return null;

    // --- ChatBot JSX Rendering ---
    return (
        <div className="chatbot-container">
            <div className="chatbot-header">
                {/* Header uses default name */}
                <div className="chatbot-title"> <FaRobot /> SoulHeal AI Assistant </div>
                <button className="chatbot-close" onClick={onClose}> <FaTimes /> </button>
            </div>
            <div className="chatbot-messages" style={{ flexGrow: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column' }}>
                 {messages.map((message, index) => ( <div key={index} style={{ marginBottom: '1rem', alignSelf: message.type === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}> <div style={{ display: 'inline-block', padding: '0.7rem 1rem', borderRadius: '15px', backgroundColor: message.type === 'user' ? '#2563eb' : '#e5e7eb', color: message.type === 'user' ? 'white' : '#374151', wordWrap: 'break-word', textAlign: 'left' }}> {message.content} </div> </div> ))}
                 {isLoading && ( <div style={{ alignSelf: 'flex-start', marginBottom: '1rem' }}> <div style={{ display: 'inline-block', padding: '0.7rem 1rem', borderRadius: '15px', backgroundColor: '#e5e7eb', color: '#374151' }}> <i>Typing...</i> </div> </div> )}
                 <div ref={messagesEndRef} style={{ height: '1px' }} />
             </div>
             <form onSubmit={handleSubmit} className="chatbot-input-form" style={{ padding: '1rem', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '0.5rem', background: '#fff' }}>
                 <input
                     type="text"
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     placeholder={
                         isGatheringContext
                             ? `Your answer for: "${contextQuestions[currentContextQuestionIndex].question}"`
                             : hasProvidedContext
                                 ? `Ask SoulHeal AI...` // Use default name here
                                 : "Ask a question or type 'yes' to personalize..."
                     }
                     className="chatbot-input"
                     style={{ flexGrow: 1, padding: '0.8rem 1rem', borderRadius: '20px', border: '1px solid #d1d5db', fontSize: '1rem' }}
                     disabled={isLoading}
                 />
                 <button
                     type="submit"
                     className="chatbot-send"
                     style={{ background: '#2563eb', color: 'white', border: 'none', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
                     disabled={isLoading}
                 >
                     <FaPaperPlane />
                 </button>
             </form>
         </div>
    );
}
// --- End of ChatBot Component ---


// --- Dashboard Component (remains the same) ---
function Dashboard() { /* ... Same as before ... */
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [showUserInfo, setShowUserInfo] = useState(false);
    const [showChatbot, setShowChatbot] = useState(false);
    const [currentJoke, setCurrentJoke] = useState('');
    const [showJoke, setShowJoke] = useState(false);

    const jokes = [ "Why don't scientists trust atoms? Because they make up everything!", "What did the grape say when it got stepped on? Nothing, it just let out a little wine!", "Why did the scarecrow win an award? Because he was outstanding in his field!", "What do you call a bear with no teeth? A gummy bear!", "Why don't eggs tell jokes? They'd crack up!", "What do you call a fake noodle? An impasta!" ];
    const getRandomJoke = () => { const randomIndex = Math.floor(Math.random() * jokes.length); setCurrentJoke(jokes[randomIndex]); setShowJoke(true); setTimeout(() => setShowJoke(false), 5000); };
    const handleSectionClick = (section) => { navigate(`/resources/${section}`); };
    const handleLogout = () => { logout(); setShowUserInfo(false); navigate('/login'); };
    const currentUser = user || { id: null, email: "Guest" };

    return (
        <div className="dashboard">
             <nav className="dashboard-nav">
                 <div className="nav-left"> <Link to="/dashboard" className="logo"> <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width="40" height="40"> <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /> </svg> SoulHeal </Link> </div>
                 <div className="nav-right"> <button onClick={getRandomJoke} className="stress-relief-button"> <FaSmile /> Instant Mood Boost </button> <div className="user-profile"> <button className="user-button" onClick={() => setShowUserInfo(!showUserInfo)} title={currentUser.email}> {currentUser.email && currentUser.email !== "Guest" ? currentUser.email.charAt(0).toUpperCase() : <FaUser />} </button> {showUserInfo && ( <div className="user-dropdown"> <h3>{currentUser.email}</h3> <button onClick={handleLogout} className="button button-secondary" style={{ width: '100%', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}> <FaSignOutAlt /> Logout </button> </div> )} </div> </div>
             </nav>
             {showJoke && ( <div className="joke-popup" style={{ position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.7)', color: 'white', padding: '1rem 2rem', borderRadius: '10px', zIndex: 1100, textAlign: 'center' }}> <FaSmile style={{ marginRight: '10px' }} /> {currentJoke} </div> )}
             <div className="dashboard-content">
                 <div className="dashboard-grid">
                    {/* Dashboard sections */}
                     <div className="dashboard-section"> <h2 className="section-title">Resource Library</h2> <div className="section-grid"> <button className="section-card" onClick={() => handleSectionClick('mental-health-videos')}> <img src="https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&w=300&h=200" alt="Mental Health Videos" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}} /> <FaYoutube className="section-icon" /> <h3>Mental Health Videos</h3> <p>Explore curated videos aiding mental well-being.</p> </button> <button className="section-card" onClick={() => handleSectionClick('professionals')}> <img src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=300&h=200" alt="Mental Health Professionals" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}} /> <FaInstagram className="section-icon" /> <h3>Mental Health Professionals</h3> <p>Hear valuable insights from experts.</p> </button> <button className="section-card" onClick={() => handleSectionClick('motivational-quotes')}> <img src="https://images.unsplash.com/photo-1483794344563-d27a8d18014e?auto=format&fit=crop&w=300&h=200" alt="Motivational Quotes" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}} /> <FaQuoteRight className="section-icon" /> <h3>Motivational Quotes</h3> <p>Your daily dose of inspiration.</p> </button> <button className="section-card" onClick={() => handleSectionClick('books')}> <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=300&h=200" alt="Book Recommendations" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}} /> <FaBook className="section-icon" /> <h3>Book Recommendations</h3> <p>Words that heal and stories that inspire.</p> </button> </div> </div>
                     <div className="dashboard-section"> <h2 className="section-title">We've got you covered!</h2> <div className="section-grid"> <button className="section-card" onClick={() => handleSectionClick('success-stories')}> <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&h=200" alt="Success Stories" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}} /> <FaStar className="section-icon" /> <h3>Success Stories</h3> <p>Inspiring journeys of overcoming challenges.</p> </button> <button className="section-card" onClick={() => handleSectionClick('study-techniques')}> <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=300&h=200" alt="Study Techniques" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}} /> <FaLightbulb className="section-icon" /> <h3>Study Techniques</h3> <p>Enhance focus and productivity.</p> </button> <button className="section-card" onClick={() => handleSectionClick('mood-games')}> <img src="https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=300&h=200" alt="Mood Boosting Games" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}} /> <FaGamepad className="section-icon" /> <h3>Mood Boosting Games</h3> <p>Engaging games to lift your spirits.</p> </button> </div> </div>
                     <div className="dashboard-section"> <h2 className="section-title">Expert Directory</h2> <div className="section-grid"> <button className="section-card" onClick={() => handleSectionClick('expert-directory')}> <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&h=200" alt="Expert Directory" className="section-image" style={{width: "100%", height: "auto", objectFit: "cover", borderRadius: "15px"}}/> <FaUserMd className="section-icon" /> <h3>Find an Expert</h3> <p>Connect with mental health professionals.</p> </button> </div> </div>
                 </div>
            </div>
             <button className="chatbot-trigger" onClick={() => setShowChatbot(true)}> <FaComments /> </button>
             <ChatBot isOpen={showChatbot} onClose={() => setShowChatbot(false)} />
         </div>
    );
}
// --- End of Dashboard Component ---

export default Dashboard;