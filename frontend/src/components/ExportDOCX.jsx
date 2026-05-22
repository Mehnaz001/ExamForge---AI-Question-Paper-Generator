import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel
} from "docx"

import { saveAs} from "file-saver"

function ExportDOCX({ paper, generateData, settingsData }) {

  const exportDocument = async () => {

    if (!paper) return

    const children = []

    // UNIVERSITY NAME
    children.push(
      new Paragraph({
        text: settingsData.universityName,
        heading: HeadingLevel.TITLE
      })
    )

    children.push(
      new Paragraph({
        text: settingsData.examinationBody
      })
    )

    children.push(
      new Paragraph({
        text: `Academic Year: ${settingsData.academicYear}`
      })
    )

    children.push(
      new Paragraph({
        text: ""
      })
    )

    // INFO
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Programme: ${generateData.programme}`,
            bold: true
          })
        ]
      })
    )

    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Subject: ${generateData.subject}`,
            bold: true
          })
        ]
      })
    )

    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Course Code: ${generateData.courseCode}`,
            bold: true
          })
        ]
      })
    )

    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Semester: ${generateData.semester}`,
            bold: true
          })
        ]
      })
    )

    children.push(
      new Paragraph({
        text: ""
      })
    )

    // SECTIONS
    paper.sections.forEach((section, sIndex) => {

      children.push(
        new Paragraph({
          text: `SECTION ${String.fromCharCode(65 + sIndex)} : ${section.title}`,
          heading: HeadingLevel.HEADING_1
        })
      )

      section.questions.forEach((q, qIndex) => {

        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `${qIndex + 1}. ${q.text} `,
              }),

              new TextRun({
                text: `[${q.marks}M]`,
                bold: true
              })
            ]
          })
        )

        // OPTIONS
        if (q.options) {

          q.options.forEach((opt, optIndex) => {

            children.push(
              new Paragraph({
                text: `(${String.fromCharCode(97 + optIndex)}) ${opt}`,
                indent: {
                  left: 400
                }
              })
            )

          })

        }

      })

      children.push(
        new Paragraph({
          text: ""
        })
      )

    })

    const doc = new Document({
      sections: [
        {
          properties: {},
          children
        }
      ]
    })

    const blob = await Packer.toBlob(doc)

    saveAs(blob, `${generateData.subject}-Question-Paper.docx`)
  }

  return (
    <button
      onClick={exportDocument}
      className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
    >
      Export DOCX
    </button>
  )
}

export default ExportDOCX