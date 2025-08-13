import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Loader2, MapPin, DollarSign, Truck, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  quickActions?: QuickAction[];
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  action: () => void;
}

// Gemini API Configuration
const GEMINI_API_KEY = 'AIzaSyA3hIGACsv2kBPbzm_pNZYuSaJAeLHjkd0';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  // Scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load chat history from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem('highwayhub-chat-history');
    if (savedMessages) {
      try {
        const parsedMessages = JSON.parse(savedMessages);
        setMessages(parsedMessages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        })));
      } catch (error) {
        console.error('Error loading chat history:', error);
      }
    }
  }, []);

  // Save chat history to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('highwayhub-chat-history', JSON.stringify(messages));
    }
  }, [messages]);

  // Initialize with greeting message
  useEffect(() => {
    if (messages.length === 0 && user) {
      const roleGreeting = {
        'fleet-owner': 'Hi Fleet Owner, how can I help you today?',
        'transporter': 'Hi Transporter, how can I help you today?',
        'shipper': 'Hi Shipper, how can I help you today?'
      };
      
      const greeting = roleGreeting[user.role] || 'Hi there, how can I help you today?';
      
      addBotMessage(greeting, [
        {
          id: 'find-hotels',
          label: 'Find Nearby Hotels',
          icon: <MapPin className="h-4 w-4" />,
          action: () => handleQuickAction('Find Nearby Hotels')
        },
        {
          id: 'check-price',
          label: 'Check Delivery Price',
          icon: <DollarSign className="h-4 w-4" />,
          action: () => handleQuickAction('Check Delivery Price')
        },
        {
          id: 'vehicle-status',
          label: 'Live Vehicle Status',
          icon: <Truck className="h-4 w-4" />,
          action: () => handleQuickAction('Live Vehicle Status')
        },
        {
          id: 'upload-doc',
          label: 'Upload Document',
          icon: <FileText className="h-4 w-4" />,
          action: () => handleQuickAction('Upload Document')
        }
      ]);
    }
  }, [user, messages.length]);

  const addUserMessage = (text: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addBotMessage = (text: string, quickActions?: QuickAction[]) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      isUser: false,
      timestamp: new Date(),
      quickActions
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const simulateTyping = async () => {
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    setIsTyping(false);
  };

  // Gemini API call function
  const callGeminiAPI = async (userMessage: string, context: string = '') => {
    try {
      const prompt = `You are an AI assistant for HighwayHub, a logistics and transportation platform. 
      
Context: ${context}

User Role: ${user?.role || 'general user'}

User Message: ${userMessage}

Please provide a helpful, professional response that's relevant to logistics, transportation, and fleet management. 
Keep responses concise but informative. If the user asks about specific logistics queries, provide realistic estimates and suggestions.

Response:`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        return data.candidates[0].content.parts[0].text;
      } else {
        throw new Error('Invalid response format from Gemini API');
      }
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      return null;
    }
  };

  const handleQuickAction = async (action: string) => {
    addUserMessage(action);
    await simulateTyping();
    
    // Use Gemini API for better responses
    const context = `User clicked the "${action}" quick action button.`;
    const aiResponse = await callGeminiAPI(action, context);
    
    if (aiResponse) {
      addBotMessage(aiResponse);
    } else {
      // Fallback responses if API fails
      let response = '';
      switch (action) {
        case 'Find Nearby Hotels':
          response = 'I found 5 hotels near your current location. The closest one is "Highway Rest Inn" - 2.3km away. Would you like me to show you the route?';
          break;
        case 'Check Delivery Price':
          response = 'To calculate delivery price, I need the origin, destination, and cargo details. Please provide: From: [City], To: [City], Weight: [Tons]';
          break;
        case 'Live Vehicle Status':
          response = 'Your vehicle (Truck ID: TRK-2024-001) is currently on Highway NH48, 45km from Delhi. Estimated arrival in Kolkata: 8 hours.';
          break;
        case 'Upload Document':
          response = 'You can upload documents through the dashboard. Supported formats: PDF, JPG, PNG. Maximum size: 10MB per file.';
          break;
        default:
          response = 'I can help you with route planning, pricing, vehicle tracking, and document management. What would you like to know?';
      }
      addBotMessage(response);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    addUserMessage(userMessage);
    setInputValue('');
    
    await simulateTyping();

    // Use Gemini API for intelligent responses
    const context = `Previous conversation context: ${messages.slice(-5).map(m => `${m.isUser ? 'User' : 'Assistant'}: ${m.text}`).join('\n')}`;
    const aiResponse = await callGeminiAPI(userMessage, context);
    
    if (aiResponse) {
      addBotMessage(aiResponse);
    } else {
      // Fallback to simple logic if API fails
      let response = '';
      const lowerMessage = userMessage.toLowerCase();

      if (lowerMessage.includes('route') && lowerMessage.includes('from') && lowerMessage.includes('to')) {
        response = 'I can help you find the best route! Please specify the exact cities for origin and destination. For example: "What is the best route from Delhi to Mumbai?"';
      } else if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('deliver')) {
        response = 'For accurate pricing, I need: Origin city, Destination city, Cargo weight, and Cargo type. Example: "How much to deliver 2 tons of steel from Delhi to Kolkata?"';
      } else if (lowerMessage.includes('return load') || lowerMessage.includes('back load')) {
        response = 'I found 3 available return loads: 1) Kolkata to Delhi (2 tons, ₹15,000), 2) Mumbai to Bangalore (1.5 tons, ₹12,000), 3) Chennai to Hyderabad (3 tons, ₹18,000).';
      } else if (lowerMessage.includes('truck') && (lowerMessage.includes('where') || lowerMessage.includes('location'))) {
        response = 'Your truck is currently on NH48, 45km from Delhi, heading towards Kolkata. ETA: 8 hours. Speed: 65 km/h.';
      } else if (lowerMessage.includes('hotel') || lowerMessage.includes('rest')) {
        response = 'I found nearby hotels: 1) Highway Rest Inn (2.3km), 2) Truck Stop Lodge (4.1km), 3) Traveler\'s Haven (5.7km). Would you like directions?';
      } else {
        response = 'I can help you with route planning, pricing calculations, vehicle tracking, finding return loads, and locating nearby facilities. What specific information do you need?';
      }

      addBotMessage(response);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col">
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <span className="font-semibold">HighwayHub AI Assistant</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.isUser
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  {message.quickActions && (
                    <div className="mt-3 space-y-2">
                      {message.quickActions.map((action) => (
                        <button
                          key={action.id}
                          onClick={action.action}
                          className="flex items-center space-x-2 w-full text-left p-2 rounded-md bg-white hover:bg-gray-50 transition-colors text-xs"
                        >
                          {action.icon}
                          <span>{action.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about logistics..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot; 