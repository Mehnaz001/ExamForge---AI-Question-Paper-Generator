function Settings({ data, setData }) {

  const update = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="p-10 bg-zinc-950 min-h-screen text-white overflow-y-auto">

      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-zinc-400 mt-2">Configure institution and export settings for ExamForge.</p>
      </div>

      {/* Institution Settings */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mt-8">
        <h2 className="text-2xl font-semibold mb-6">Institution Settings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">University Name</label>
            <input
              type="text"
              value={data.universityName}
              onChange={e => update("universityName", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">Affiliation / Board</label>
            <select
              value={data.affiliation}
              onChange={e => update("affiliation", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            >
              <option>Autonomous</option>
              <option>Punjab University</option>
              <option>AICTE</option>
              <option>UGC</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">Examination Body</label>
            <input
              type="text"
              value={data.examinationBody}
              onChange={e => update("examinationBody", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            />
          </div>

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">Academic Year</label>
            <input
              type="text"
              value={data.academicYear}
              onChange={e => update("academicYear", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            />
          </div>

        </div>
      </div>

      {/* Output & Export */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mt-6">
        <h2 className="text-2xl font-semibold mb-6">Output & Export</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">Primary Export</label>
            <select
              value={data.primaryExport}
              onChange={e => update("primaryExport", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            >
              <option>Both PDF + DOCX</option>
              <option>PDF Only</option>
              <option>DOCX Only</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">Answer Key</label>
            <select
              value={data.answerKey}
              onChange={e => update("answerKey", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            >
              <option>Separate Sheet</option>
              <option>Include in Document</option>
              <option>Do Not Generate</option>
            </select>
          </div>

        </div>
      </div>

      {/* Advanced Settings */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mt-6">
        <h2 className="text-2xl font-semibold mb-6">Advanced Settings</h2>

        <div className="space-y-5">
          <div className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-4">
            <div>
              <h3 className="font-medium">CO/BL Tags</h3>
              <p className="text-sm text-zinc-500 mt-1">
                Include Course Outcome and Bloom Level tags in generated paper.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={data.coBLTags}
                onChange={e => update("coBLTags", e.target.checked)}
              />
              <div className="w-11 h-6 bg-zinc-700 rounded-full peer peer-checked:bg-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-black after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 mb-20">
        <button className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-[1.02] transition">
          Save Settings
        </button>
      </div>

    </div>
  )
}

export default Settings