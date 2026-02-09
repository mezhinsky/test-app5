import { Link } from "react-router";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Тестовые задания</h1>
        <nav className="flex flex-col gap-2">
          <Link
            to="/task1"
            className="text-primary underline underline-offset-4 hover:opacity-80"
          >
            Задание 1 — Круг выполнения плана
          </Link>
          <Link
            to="/task2"
            className="text-primary underline underline-offset-4 hover:opacity-80"
          >
            Задание 2 — Таблица статистики по городам
          </Link>
        </nav>
      </div>
    </div>
  );
}
