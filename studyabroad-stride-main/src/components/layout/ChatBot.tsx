import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, X, Send } from "lucide-react";
import { Input } from "@/components/ui/input";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm here to help you with any questions about studying abroad. What would you like to know?",
      isBot: true,
      timestamp: new Date(),
      showBookButton: false
    }
  ]);
  const [inputValue, setInputValue] = useState("");

  // Function to open booking modal
  const openBookingModal = () => {
    window.dispatchEvent(new CustomEvent('openBookingModal', { 
      detail: { service: "General Consultation" }
    }));
  };

  // Listen for country tile clicks
  useState(() => {
    const handleOpenChatbot = (event: CustomEvent) => {
      const { country, message, countryData } = event.detail;
      setIsOpen(true);
      
      // Add country-specific bot message
      const countryMessage = {
        id: Date.now(),
        text: `Great choice! Let me tell you about studying in ${country}:\n\n📍 Overview: ${countryData.details.overview}\n\n💰 Cost Breakdown: ${countryData.details.costBreakdown}\n\n🎓 Top Universities: ${countryData.details.universities.join(", ")}\n\n✅ Key Advantages: ${countryData.details.advantages.join(", ")}\n\nWould you like to book a consultation to discuss your ${country} study plans in detail?`,
        isBot: true,
        timestamp: new Date(),
        showBookButton: true
      };
      
      setMessages(prev => [...prev, countryMessage]);
    };

    window.addEventListener('openChatbot', handleOpenChatbot as EventListener);
    
    return () => {
      window.removeEventListener('openChatbot', handleOpenChatbot as EventListener);
    };
  });

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
      showBookButton: false
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot response with book a call button
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: inputValue.toLowerCase().includes("book") || inputValue.toLowerCase().includes("call") || inputValue.toLowerCase().includes("consultation")
          ? "I'd be happy to help you book a consultation! Our experts can provide personalized guidance for your study abroad journey. Click the button below to schedule your call."
          : "Thanks for your question! This is a demo chatbot. In the full version, I'd provide detailed information about studying abroad, visa requirements, costs, and more. Would you like to book a consultation with our experts?",
        isBot: true,
        timestamp: new Date(),
        showBookButton: true
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 shadow-xl hover:scale-110 transition-all duration-300"
          size="lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="w-80 h-96 shadow-2xl border-2 border-border">
          <CardHeader className="bg-primary text-primary-foreground rounded-t-lg p-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Study Abroad Assistant</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground hover:bg-primary-foreground/20 p-1"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-primary-foreground/80 text-xs">
              Online • Ask me anything about studying abroad
            </p>
          </CardHeader>
          
          <CardContent className="p-0 flex flex-col h-full">
            {/* Messages Area */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-64">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.isBot
                        ? 'bg-muted text-foreground'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    <div className="whitespace-pre-line">{message.text}</div>
                    {message.isBot && message.showBookButton && (
                      <Button 
                        size="sm" 
                        className="mt-2 w-full"
                        onClick={openBookingModal}
                      >
                        Book a Call with Us
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="border-t border-border p-3">
              <div className="flex space-x-2">
                <Input
                  placeholder="Ask about studying abroad..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 text-sm"
                />
                <Button
                  size="sm"
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ChatBot;