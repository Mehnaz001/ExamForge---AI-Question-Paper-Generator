import {
  FileText,
  Eye,
  Settings,
  History,
  ClipboardList
} from "lucide-react"

function Sidebar({ currentPage, setCurrentPage }) {

  return (

    <div className="w-64 h-screen bg-zinc-900 text-white flex flex-col p-4 border-r border-zinc-800 ">

      {/* Logo Section */}

      <div className="mb-10">

        <h1 className="text-2xl font-bold">
          ExamForge
        </h1>

        <p className="text-zinc-400 text-sm mt-1">
          AI Question Paper Generator
        </p>

      </div>

      {/* Menu */}

      <div className="flex flex-col gap-2">

        {/* Generate */}

        <button
          onClick={() => setCurrentPage("generate")}
          className={`p-3 rounded-xl text-left transition-all duration-200 ${
            currentPage === "generate"
              ? "bg-zinc-800"
              : "hover:bg-zinc-800"
          }`}
        >

          <div className="flex items-center gap-3">

            <FileText size={18} />

            <span>
              Generate Paper
            </span>

          </div>

        </button>

        {/* Preview */}

        <button
          onClick={() => setCurrentPage("preview")}
          className={`p-3 rounded-xl text-left transition-all duration-200 ${
            currentPage === "preview"
              ? "bg-zinc-800"
              : "hover:bg-zinc-800"
          }`}
        >

          <div className="flex items-center gap-3">

            <Eye size={18} />

            <span>
              Preview Paper
            </span>

          </div>

        </button>

        {/* Rubrik */}

        <button
          className="p-3 rounded-xl text-left opacity-40 cursor-not-allowed"
        >

          <div className="flex items-center gap-3">

            <ClipboardList size={18} />

            <span>
              Rubrik Builder
            </span>

          </div>

        </button>

        {/* Past Papers */}

        <button
          className="p-3 rounded-xl text-left opacity-40 cursor-not-allowed"
        >

          <div className="flex items-center gap-3">

            <History size={18} />

            <span>
              Past Papers
            </span>

          </div>

        </button>

        {/* Settings */}

        <button
          onClick={() => setCurrentPage("settings")}
          className={`p-3 rounded-xl text-left transition-all duration-200 ${
            currentPage === "settings"
              ? "bg-zinc-800"
              : "hover:bg-zinc-800"
          }`}
        >

          <div className="flex items-center gap-3">

            <Settings size={18} />

            <span>
              Settings
            </span>

          </div>

        </button>

      </div>

    </div>
  )
}

export default Sidebar