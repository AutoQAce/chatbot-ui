export const TestChat = () => {
  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Test Chat</h2>
      </div>
      
      {/* Messages Area */}
      <div className="flex-1 p-4">
        <div className="space-y-4">
          {/* User message */}
          <div className="flex justify-end">
            <div className="bg-blue-500 text-white rounded-lg px-4 py-2 max-w-xs">
              Hello! This is a test message.
            </div>
          </div>
          
          {/* Bot message */}
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-800 rounded-lg px-4 py-2 max-w-xs">
              Hi! I'm the chatbot. How can I help you today?
            </div>
          </div>
        </div>
      </div>
      
      {/* Input Area */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};