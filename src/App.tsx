import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "@/pages/Home";
import Task1 from "@/pages/Task1";
import Task2 from "@/pages/Task2";

export default function App() {
  return (
    <BrowserRouter>
      <header className="border-b px-6 py-3 flex items-center gap-6">
        <Link to="/" className="font-semibold">
          Тестовые задания
        </Link>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <Link to="/task1" className="hover:text-foreground">
            Задание 1
          </Link>
          <Link to="/task2" className="hover:text-foreground">
            Задание 2
          </Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/task1" element={<Task1 />} />
          <Route path="/task2" element={<Task2 />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
