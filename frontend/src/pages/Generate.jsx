function Generate({ data, setData, onGenerate, isGenerating }) {

  const update = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const updateQuestionType = (index, field, value) => {
    const updated = [...data.questionTypes]
    updated[index] = { ...updated[index], [field]: field === "marksPerQuestion" ? Number(value) : value }
    setData(prev => ({ ...prev, questionTypes: updated }))
  }

  const changeCount = (index, delta) => {
    const updated = [...data.questionTypes]
    const newCount = updated[index].count + delta
    if (newCount < 0) return
    updated[index] = { ...updated[index], count: newCount }
    setData(prev => ({ ...prev, questionTypes: updated }))
  }

  const totalMarks = data.questionTypes.reduce(
    (total, item) => total + item.count * item.marksPerQuestion, 0
  )

  const handleFileChange = (e) => {
    update("syllabus", e.target.files[0] ?? null)
  }

  return (
    <div className="p-10 bg-zinc-950 min-h-screen text-white overflow-y-auto">

      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold">Generate Question Paper</h1>
        <p className="text-zinc-400 mt-2">Configure exam settings and generate AI-powered papers.</p>
      </div>

      {/* Upload Section */}
      <div className="bg-zinc-900 p-6 rounded-2xl mt-8 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-1">Upload Syllabus</h2>
        <p className="text-sm text-zinc-400 mb-5">Supported formats: PDF, DOCX, TXT (Max 20MB)</p>

        <label className="border-2 border-dashed border-zinc-700 rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-white transition bg-zinc-950">
          <input
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={handleFileChange}
          />
          <div className="text-5xl mb-4">📄</div>
          {data.syllabus ? (
            <p className="font-medium text-green-400">{data.syllabus.name}</p>
          ) : (
            <>
              <p className="font-medium text-zinc-200">Drag & Drop syllabus here</p>
              <p className="text-sm text-zinc-500 mt-2">or click to browse files</p>
            </>
          )}
        </label>
      </div>

      {/* Course Details */}
      <div className="bg-zinc-900 p-6 rounded-2xl mt-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-6">Course Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Department</label>
            <input
              type="text"
              list="department-options"
              placeholder="Select or type department"
              value={data.department}
              onChange={e => update("department", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white placeholder:text-zinc-500"
            />
            <datalist id="department-options">
              <option value="Computer Science & Application" />
              <option value="Computer Science" />
              <option value="Civil Engineering" />
              <option value="Mechanical Engineering" />
              <option value="Electrical Engineering" />
            </datalist>
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Programme</label>
            <input
              type="text"
              list="programme-options"
              placeholder="Select or type programme"
              value={data.programme}
              onChange={e => update("programme", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white placeholder:text-zinc-500"
            />
            <datalist id="programme-options">
              <option value="BCA" />
              <option value="MCA" />
              <option value="PGDCA" />
              <option value="B.Tech" />
              <option value="Diploma" />
            </datalist>
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Subject / Course</label>
            <input
              type="text"
              placeholder="Enter subject name"
              value={data.subject}
              onChange={e => update("subject", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Course Code</label>
            <input
              type="text"
              placeholder="CS-401"
              value={data.courseCode}
              onChange={e => update("courseCode", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Semester</label>
            <select
              value={data.semester}
              onChange={e => update("semester", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            >
              <option value="">Select Semester</option>
              {["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Credit Hours</label>
            <input
              type="number"
              placeholder="4"
              value={data.creditHours}
              onChange={e => update("creditHours", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Total Marks</label>
            <input
              type="number"
              value={totalMarks}
              readOnly
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white opacity-60"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Duration</label>
            <input
              type="text"
              placeholder="3 Hours"
              value={data.duration}
              onChange={e => update("duration", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white placeholder:text-zinc-500"
            />
          </div>

        </div>
      </div>

      {/* Exam Configuration */}
      <div className="bg-zinc-900 p-6 rounded-2xl mt-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-6">Exam Configuration</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Exam Type</label>
            <select
              value={data.examType}
              onChange={e => update("examType", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            >
              <option>Even-semester</option>
              <option>Odd-semester</option>
              <option>Mid-semester-test</option>
              <option>Reappear</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Difficulty Mix</label>
            <select
              value={data.difficultyMix}
              onChange={e => update("difficultyMix", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            >
              <option>University standard</option>
              <option>Easy</option>
              <option>Moderate</option>
              <option>Hard</option>
              <option>Mixed</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium text-zinc-300">Answer Choice</label>
            <select
              value={data.answerChoice}
              onChange={e => update("answerChoice", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
            >
              <option>Attempt any 5 of 8</option>
              <option>Attempt any 4 of 6</option>
              <option>All compulsory</option>
            </select>
          </div>

        </div>
      </div>

      {/* Question Weightage */}
      <div className="bg-zinc-900 p-6 rounded-2xl mt-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-6">Question Type & Weightage</h2>
        <div className="space-y-5">
          {data.questionTypes.map((item, index) => {
            const sectionMarks = item.count * item.marksPerQuestion
            const percentage = totalMarks > 0 ? ((sectionMarks / totalMarks) * 100).toFixed(1) : 0

            return (
              <div key={index} className="border border-zinc-800 rounded-2xl p-5 bg-zinc-950">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-sm text-zinc-500">{item.marksRange}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => changeCount(index, -1)}
                      className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 hover:bg-zinc-800"
                    >−</button>
                    <span className="font-semibold text-lg">{item.count}</span>
                    <button
                      onClick={() => changeCount(index, +1)}
                      className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 hover:bg-zinc-800"
                    >+</button>
                  </div>
                </div>

                <div className="mt-5 flex flex-col md:flex-row gap-4">
                  <div>
                    <p className="text-sm text-zinc-400 mb-2">Marks per Question</p>
                    <select
                      value={item.marksPerQuestion}
                      onChange={e => updateQuestionType(index, "marksPerQuestion", e.target.value)}
                      className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2 text-white"
                    >
                      {item.title === "MCQ / Objective" ? (
                        <option value={1}>1</option>
                      ) : item.title === "Short Answer" ? (
                        <>{[3, 4, 5].map(v => <option key={v} value={v}>{v}</option>)}</>
                      ) : item.title === "Numerical / Derivation" ? (
                        <>{[10, 15].map(v => <option key={v} value={v}>{v}</option>)}</>
                      ) : (
                        <option value={item.marksPerQuestion}>{item.marksPerQuestion}</option>
                      )}
                    </select>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 mb-2">Section Marks</p>
                    <div className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700">
                      {sectionMarks} Marks
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="w-full bg-zinc-800 rounded-full h-3">
                    <div style={{ width: `${percentage}%` }} className="bg-white h-3 rounded-full transition-all" />
                  </div>
                  <p className="text-sm mt-2 font-medium text-zinc-300">{percentage}%</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Generate Button */}
      <div className="mt-8 mb-20">
        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className={`bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold transition
    ${isGenerating
              ? "opacity-50 cursor-not-allowed"
              : "hover:scale-[1.02]"
            }`}
        >
          {isGenerating ? "Generating..." : "Generate Question Paper"}
        </button>
      </div>

    </div>
  )
}

export default Generate