// src/App.jsx
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import KnowledgeBasePage from "./pages/KnowledgeBasePage";

export default function App() {
  return (
    <div className="flex flex-col h-screen overflow-hidden font-sans bg-gray-50">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeId="knowledge-base" />
        <main className="flex flex-1 flex-col overflow-hidden">
          <KnowledgeBasePage />
        </main>
      </div>
    </div>
  );
}
