export async function exportToPDF(element, options = {}){
  const opt = Object.assign({
    margin: 0.5,
    filename: 'resume.pdf',
    image: { type: 'jpeg', quality: 1 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
  }, options)

  const html2pdfModule = await import('html2pdf.js')
  const html2pdf = html2pdfModule.default ?? html2pdfModule
  await html2pdf().set(opt).from(element).save()
}
