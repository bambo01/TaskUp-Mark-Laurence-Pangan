import Image from "next/image";
import type { ViewValue } from "@/lib/types";
import ViewTabs from "@/components/ViewTabs";
import { IoAddCircleOutline } from "react-icons/io5";

type NavbarProps = {
  view: ViewValue;
  onViewChange: (value: ViewValue) => void;
  onAddTask: () => void;
};

export default function Navbar({ view, onViewChange, onAddTask }: NavbarProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-zinc-200 bg-white px-4  sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
      <div className="flex items-center justify-between sm:contents">
        <Image
          src="/taskup-logo.svg"
          alt="Task Manager"
          width={158}
          height={158}
          className=""
        />

        <button
          type="button"
          onClick={onAddTask}
          className="rounded-lg flex items-center gap-3 px-4 py-2 text-lg font-medium text-white bg-primary cursor-pointer hover:bg-primary/80 sm:order-3"
        >
          <IoAddCircleOutline className="text-lg" />
          Add Task
        </button>
      </div>

      <div className="flex justify-center mb-3 sm:mb-0 sm:order-2 sm:flex-1">
        <ViewTabs value={view} onChange={onViewChange} />
      </div>
    </header>
  );
}
