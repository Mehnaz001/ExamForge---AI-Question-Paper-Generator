import ExportPDF from "../components/ExportPDF"
import ExportDOCX from "../components/ExportDOCX"

function Preview({ paper, generateData, settingsData }) {

  if (!paper || !paper.sections) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <h1 className="text-2xl font-semibold">
          No Question Paper Generated
        </h1>
      </div>
    )
  }

  // TOTAL MARKS CALCULATION
  const totalMarks = paper.sections.reduce((acc, section) => {
    const sectionMarks = section.questions.reduce(
      (sum, q) => sum + (q.marks || 0),
      0
    )

    return acc + sectionMarks
  }, 0)

  return (
    <div className="min-h-screen bg-zinc-950 p-8">

      {/* TOP BAR */}
      <div className="max-w-5xl mx-auto flex items-center justify-between mb-6">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Question Paper Preview
          </h1>

          <p className="text-zinc-400 mt-1">
            Review before export or print
          </p>
        </div>

        <div className="flex gap-3">

          <ExportPDF />

          <ExportDOCX
            paper={paper}
            generateData={generateData}
            settingsData={settingsData}
          />

          <button
            onClick={() => window.print()}
            className="px-5 py-2 rounded-lg bg-white text-black"
          >
            Print
          </button>

        </div>

      </div>

      {/* PAPER */}
      <div
        id="paper"
        className="bg-white text-black max-w-5xl mx-auto p-10 shadow-2xl"
      >

        {/* UNIVERSITY HEADER */}
        <div className="text-center border-b-2 border-black pb-4">

          <h1 className="text-2xl font-bold uppercase tracking-wide">
            {settingsData?.universityName || "University Name"}
          </h1>

          <p className="text-sm mt-1">
            {settingsData?.examinationBody}
          </p>

          <p className="text-sm">
            Academic Year : {settingsData?.academicYear}
          </p>

          <h2 className="mt-4 text-lg font-bold uppercase">
            {generateData?.examType} Examination
          </h2>

        </div>

        {/* DETAILS TABLE */}
        <div className="border border-black mt-6">

          {/* ROW 1 */}
          <div className="grid grid-cols-4 border-b border-black text-sm">

            <div className="border-r border-black p-2 font-semibold">
              Department
            </div>

            <div className="border-r border-black p-2">
              {generateData?.department || "-"}
            </div>

            <div className="border-r border-black p-2 font-semibold">
              Programme
            </div>

            <div className="p-2">
              {generateData?.programme || "-"}
            </div>

          </div>

          {/* ROW 2 */}
          <div className="grid grid-cols-4 border-b border-black text-sm">

            <div className="border-r border-black p-2 font-semibold">
              Subject
            </div>

            <div className="border-r border-black p-2">
              {generateData?.subject || "-"}
            </div>

            <div className="border-r border-black p-2 font-semibold">
              Course Code
            </div>

            <div className="p-2">
              {generateData?.courseCode || "-"}
            </div>

          </div>

          {/* ROW 3 */}
          <div className="grid grid-cols-4 border-b border-black text-sm">

            <div className="border-r border-black p-2 font-semibold">
              Semester
            </div>

            <div className="border-r border-black p-2">
              {generateData?.semester || "-"}
            </div>

            <div className="border-r border-black p-2 font-semibold">
              Duration
            </div>

            <div className="p-2">
              {generateData?.duration || "3 Hours"}
            </div>

          </div>

          {/* ROW 4 */}
          <div className="grid grid-cols-4 text-sm">

            <div className="border-r border-black p-2 font-semibold">
              Exam Type
            </div>

            <div className="border-r border-black p-2">
              {generateData?.examType || "-"}
            </div>

            <div className="border-r border-black p-2 font-semibold">
              Maximum Marks
            </div>

            <div className="p-2 font-bold">
              {totalMarks}
            </div>

          </div>

        </div>

        {/* INSTRUCTIONS */}
        <div className="mt-6">

          <h3 className="font-bold underline text-sm mb-2">
            Instructions:
          </h3>

          <ol className="list-decimal ml-5 text-sm space-y-1">
            <li>
              Attempt all questions.
            </li>

            <li>
              All questions carry equal marks as mentioned.
            </li>

            <li>
              Read all questions carefully before answering.
            </li>

            <li>
              Draw diagrams wherever necessary.
            </li>
          </ol>

        </div>

        {/* SECTIONS */}
        <div className="mt-8">

          {paper.sections.map((section, sIndex) => {

            const sectionMarks = section.questions.reduce(
              (sum, q) => sum + (q.marks || 0),
              0
            )

            return (
              <div key={sIndex} className="mb-10">

                {/* SECTION HEADER */}
                <div className="flex justify-between items-center border-y-2 border-black py-2 mb-4">

                  <h2 className="font-bold uppercase text-lg">
                    Section {String.fromCharCode(65 + sIndex)} : {section.title}
                  </h2>

                  <span className="font-semibold">
                    [{sectionMarks} Marks]
                  </span>

                </div>

                {/* QUESTIONS */}
                <div className="space-y-5">

                  {section.questions.map((q, qIndex) => (

                    <div
                      key={qIndex}
                      className="flex gap-4 text-sm"
                    >

                      {/* QUESTION NUMBER */}
                      <div className="font-semibold min-w-[30px]">
                        {qIndex + 1}.
                      </div>

                      {/* QUESTION */}
                      <div className="flex-1">

                        <p className="leading-relaxed">
                          {q.text}
                        </p>

                        {/* OPTIONS */}
                        {q.options && (
                          <div className="grid grid-cols-2 gap-y-1 mt-3 ml-3">

                            {q.options.map((opt, optIndex) => (
                              <div key={optIndex}>
                                ({String.fromCharCode(97 + optIndex)}) {opt}
                              </div>
                            ))}

                          </div>
                        )}

                      </div>

                      {/* MARKS */}
                      <div className="font-semibold whitespace-nowrap">
                        [{q.marks}M]
                      </div>

                    </div>

                  ))}

                </div>

              </div>
            )
          })}

        </div>

        {/* FOOTER */}
        <div className="border-t border-black mt-10 pt-6 flex justify-between text-sm">

          <div>
            <p className="font-semibold">
              Examiner Signature
            </p>
          </div>

          <div>
            <p className="font-semibold">
              HOD Signature
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Preview