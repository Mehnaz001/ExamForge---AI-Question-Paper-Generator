import html2pdf from "html2pdf.js"

function ExportPDF() {

  const handleDownload = () => {
    const element = document.getElementById("paper")

    html2pdf()
      .from(element)
      .set({
        margin: 0.5,
        filename: "question-paper.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { format: "a4" }
      })
      .save()
  }

  return (
    <button
      onClick={handleDownload}
      className="px-5 py-2 bg-black text-white rounded-lg"
    >
      Download PDF
    </button>
  )
}

export default ExportPDF