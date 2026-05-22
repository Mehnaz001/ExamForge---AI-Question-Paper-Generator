import { useState } from "react"
import Sidebar from "./components/Sidebar"
import Generate from "./pages/Generate.jsx"
import Preview from "./pages/Preview.jsx"
import Settings from "./pages/Settings.jsx"

function App() {

  const [currentPage, setCurrentPage] = useState("generate")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedPaper, setGeneratedPaper] = useState(null)

  // All generate form state lives here
  const [generateData, setGenerateData] = useState({
    syllabus: null,
    department: "",
    programme: "",
    subject: "",
    courseCode: "",
    semester: "",
    creditHours: "",
    duration: "",
    examType: "Even-semester",
    difficultyMix: "University standard",
    answerChoice: "Attempt any 5 of 8",
    questionTypes: [
      { title: "MCQ / Objective", marksRange: "1 mark", marksPerQuestion: 1, count: 10 },
      { title: "Short Answer", marksRange: "3–5 marks", marksPerQuestion: 5, count: 6 },
      { title: "Long Answer / Descriptive", marksRange: "10 marks", marksPerQuestion: 10, count: 4 },
      { title: "Numerical / Derivation", marksRange: "10–15 marks", marksPerQuestion: 10, count: 2 },
      { title: "Case Study / Design", marksRange: "20 marks", marksPerQuestion: 20, count: 1 },
    ],
  })

  // All settings state lives here
  const [settingsData, setSettingsData] = useState({
    universityName: "ABC University of Engineering",
    affiliation: "Autonomous",
    examinationBody: "Examination Control Division",
    academicYear: "2025–26",
    primaryExport: "Both PDF + DOCX",
    answerKey: "Separate Sheet",
    coBLTags: true,
  })

  const handleGenerate = async () => {
    // 1. Basic validation
    if (!generateData.subject) {
      alert("Please enter a subject name.")
      return
    }
    if (!generateData.syllabus) {
      alert("Please upload a syllabus file.")
      return
    }

    // 2. Package everything into FormData
    // (FormData is needed because we're sending a file + JSON together)
    const formData = new FormData()

    // Syllabus file
    formData.append("syllabus", generateData.syllabus)

    // Course details
    formData.append("department", generateData.department)
    formData.append("programme", generateData.programme)
    formData.append("subject", generateData.subject)
    formData.append("courseCode", generateData.courseCode)
    formData.append("semester", generateData.semester)
    formData.append("creditHours", generateData.creditHours)
    formData.append("duration", generateData.duration)

    // Exam config
    formData.append("examType", generateData.examType)
    formData.append("difficultyMix", generateData.difficultyMix)
    formData.append("answerChoice", generateData.answerChoice)

    // Question types — JSON stringified (array can't go in FormData directly)
    formData.append("questionTypes", JSON.stringify(generateData.questionTypes))

    // Settings (institution info)
    formData.append("universityName", settingsData.universityName)
    formData.append("affiliation", settingsData.affiliation)
    formData.append("examinationBody", settingsData.examinationBody)
    formData.append("academicYear", settingsData.academicYear)
    formData.append("primaryExport", settingsData.primaryExport)
    formData.append("answerKey", settingsData.answerKey)
    formData.append("coBLTags", settingsData.coBLTags)

    // 3. Send to backend
    try {
      setIsGenerating(true)
      // Debug FormData
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1])
      }

      const response = await fetch("http://localhost:8000/generate", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`)
      }

      const result = await response.json()
      console.log("Generated paper:", result)

      // Store result and navigate to preview
      setGeneratedPaper(result.paper)
      setCurrentPage("preview")

    } catch (err) {
      console.error("Generation failed:", err)
      alert("Something went wrong. Is your backend running?")
    } finally {
      setIsGenerating(false)
    }
  }
  const renderPage = () => {
    switch (currentPage) {
      case "generate": 
        return (
          <Generate
            data={generateData}
            setData={setGenerateData}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        )
      case "preview":
        return <Preview paper={generatedPaper} generateData={generateData} settingsData={settingsData} />
      case "settings":
        return <Settings data={settingsData} setData={setSettingsData} />
      default:
        return <Generate data={generateData} setData={setGenerateData} />
    }
  }

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <div className="w-72 flex-shrink-0">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </div>
      <main className="flex-1 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  )
}

export default App