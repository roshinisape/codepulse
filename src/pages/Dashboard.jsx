import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiSend, FiCpu, FiCheckCircle } from 'react-icons/fi';
import './Dashboard.css';

export default function Dashboard() {
  const { user, addSkillToHistory } = useAuth();
  const [inputSkill, setInputSkill] = useState('');
  const [messages, setMessages] = useState([
    { 
      sender: 'bot', 
      isStructured: false, 
      text: `Hi ${user?.name || 'Developer'}! Enter a programming language or skill, and I'll generate a complete roadmap and career guide for you.` 
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const generateDetailedGuidance = (skill) => {
    const s = skill.toLowerCase().trim();
    
    // Default structure for unknown skills
    let response = {
      isStructured: true,
      title: skill,
      intro: `${skill} is an important technology in the modern development ecosystem. Mastering it will open up various software engineering opportunities and enhance your ability to solve complex problems effectively.`,
      careers: [
        "Software Engineer: Build and maintain systems using this technology.",
        "Specialized Developer: Focus solely on applications built with this stack.",
        "Technical Consultant: Advise companies on integrating this technology."
      ],
      tech: ["Git/GitHub", "Docker Basics", "Related Frameworks", "CI/CD"],
      roadmap: [
        "Learn the syntax, basic data types, and core concepts.",
        "Understand advanced features and memory/state management.",
        "Build a simple CRUD application to solidify basics.",
        "Learn testing, debugging, and deployment strategies.",
        "Contribute to open-source or build a large scalable project."
      ],
      useCases: ["Enterprise applications", "Process automation", "Web or System Services"],
      tips: "Consistency is key. Build projects rather than just reading tutorials."
    };

    if (s.includes('javascript') || s.includes('js')) {
      response.intro = "JavaScript is the versatile, high-level programming language that powers the dynamic behavior on most websites. It is essential for modern web development, allowing you to build interactive frontends and scalable backends.";
      response.careers = [
        "Frontend Developer: Create interactive UIs using React, Vue, or Angular.",
        "Backend Developer: Build robust server-side APIs using Node.js and Express.",
        "Full-Stack Engineer: Manage both client and server applications."
      ];
      response.tech = ["TypeScript", "React / Next.js", "Node.js", "TailwindCSS"];
      response.roadmap = [
        "Master vanilla JS (ES6+ variables, arrow functions, promises).",
        "Understand the DOM, event listeners, and browser APIs.",
        "Learn a frontend framework (like React) and state management.",
        "Dive into backend with Node.js, Express, and REST APIs.",
        "Explore database integration (MongoDB or PostgreSQL)."
      ];
      response.useCases = ["Single Page Applications (SPAs)", "Progressive Web Apps (PWAs)", "Real-time chat servers (Socket.io)"];
      response.tips = "Start with Vanilla JS before jumping into React. Build a to-do list, then a weather app!";
    } else if (s.includes('python')) {
      response.intro = "Python is a high-level, interpreted language known for its readability and simplicity. It's incredibly versatile, dominating fields ranging from web development to artificial intelligence and data science.";
      response.careers = [
        "Data Scientist: Analyze complex data and build predictive models.",
        "Backend Developer: Create web servers with Django or FastAPI.",
        "Machine Learning Engineer: Develop AI systems and neural networks."
      ];
      response.tech = ["Django / Flask", "Pandas & NumPy", "TensorFlow / PyTorch", "PostgreSQL"];
      response.roadmap = [
        "Learn basic syntax, lists, dictionaries, and functions.",
        "Understand Object-Oriented Programming (OOP) in Python.",
        "Explore basic libraries like requests, math, and datetime.",
        "Pick a track: Learn Flask/Django for Web OR Pandas for Data.",
        "Build an API or analyze a Kaggle dataset."
      ];
      response.useCases = ["Data analysis and visualization", "AI and Machine Learning models", "Automated scripting and web scraping"];
      response.tips = "Python relies heavily on spacing/indentation. Practice writing clean, pip8 compliant code.";
    } else if (s.includes('react')) {
      response.intro = "React is a popular, open-source JavaScript library developed by Facebook for building user interfaces. It uses a component-based architecture and a virtual DOM for exceptional performance.";
      response.careers = [
        "React Developer: Build fast, interactive web applications.",
        "Frontend Architect: Design scalable UI systems and design systems.",
        "Mobile Developer (React Native): Extend your web skills to build iOS/Android apps."
      ];
      response.tech = ["Vite", "React Router", "Redux / Zustand", "Next.js"];
      response.roadmap = [
        "Learn JSX, Components, and Props.",
        "Master React Hooks (useState, useEffect, useMemo).",
        "Implement routing with React Router.",
        "Learn global state management (Context API or Zustand).",
        "Move towards SSR/SSG with Next.js for production."
      ];
      response.useCases = ["Interactive Dashboards", "E-commerce Platforms", "Social Media Feeds"];
      response.tips = "Don't overuse useEffect. Think in components and keep your state as local as possible.";
    }

    return response;
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputSkill.trim()) return;

    const userSkill = inputSkill.trim();
    setInputSkill('');
    
    // Add User Message
    setMessages(prev => [...prev, { sender: 'user', text: userSkill }]);
    setLoading(true);

    // Simulate bot delay
    setTimeout(() => {
      const suggestion = generateDetailedGuidance(userSkill);
      setMessages(prev => [...prev, { sender: 'bot', ...suggestion }]);
      
      // Store in history
      const briefSummary = suggestion.careers[0];
      addSkillToHistory(userSkill, briefSummary);
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="dashboard-container">
      <div className="chat-window glass-panel">
        <div className="chat-header">
          <div className="header-orb"></div>
          <div>
            <h2>CodePulse Assistant</h2>
            <p>Intelligence Online ⚡</p>
          </div>
        </div>
        
        <div className="chat-body">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-bubble-container ${msg.sender}`}>
              {msg.sender === 'bot' ? (
                <div className="bot-bubble-wrapper">
                  <div className="bot-avatar"><FiCpu /></div>
                  <div className="bot-bubble">
                    {!msg.isStructured ? (
                      <p className="bubble-text">{msg.text}</p>
                    ) : (
                      <div className="structured-response">
                        <h3 className="guide-title">Guide to {msg.title}</h3>
                        <p className="guide-intro">{msg.intro}</p>
                        
                        <h4>Top Career Paths</h4>
                        <ul>
                          {msg.careers.map((career, i) => (
                            <li key={i}>{career}</li>
                          ))}
                        </ul>

                        <h4>Technologies to Learn</h4>
                        <div className="tech-tags">
                          {msg.tech.map((t, i) => (
                            <span key={i} className="tech-tag">{t}</span>
                          ))}
                        </div>

                        <h4>Step-by-Step Roadmap</h4>
                        <ol className="roadmap-list">
                          {msg.roadmap.map((step, i) => (
                            <li key={i}><span>{step}</span></li>
                          ))}
                        </ol>

                        <h4>Real-World Use Cases</h4>
                        <ul>
                          {msg.useCases.map((uc, i) => (
                            <li key={i}>{uc}</li>
                          ))}
                        </ul>

                        <div className="guide-tips">
                          <strong><FiCheckCircle className="inline-icon"/> Final Tip:</strong> {msg.tips}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="user-bubble">
                  <p className="bubble-text">{msg.text}</p>
                </div>
              )}
            </div>
          ))}

          {loading && (
             <div className="chat-bubble-container bot">
               <div className="bot-bubble-wrapper">
                 <div className="bot-avatar"><FiCpu /></div>
                 <div className="bot-bubble typing-indicator">
                   <span></span><span></span><span></span>
                 </div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="chat-input-area">
          <input 
            type="text" 
            value={inputSkill}
            onChange={(e) => setInputSkill(e.target.value)}
            placeholder="E.g., JavaScript, React, Python..."
            disabled={loading}
          />
          <button type="submit" disabled={loading || !inputSkill.trim()}>
            <FiSend size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
