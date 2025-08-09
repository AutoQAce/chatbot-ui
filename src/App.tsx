import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ChatContainer } from './components/ChatContainer';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="h-screen w-screen bg-gray-50">
        <ChatContainer />
      </div>
    </QueryClientProvider>
  );
}

export default App;
