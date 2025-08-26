declare const pdfjsLib: any;
declare const mammoth: any;

export async function parseFile(file: File): Promise<string> {
  const extension = file.name.split('.').pop()?.toLowerCase();

  if (extension === 'pdf') {
    return parsePdf(file);
  } else if (extension === 'docx') {
    return parseDocx(file);
  } else if (['txt', 'md'].includes(extension || '')) {
    return parseTxt(file);
  } else {
    return Promise.reject(new Error(`Tipo de arquivo não suportado: .${extension}. Por favor, anexe um arquivo PDF, DOCX ou TXT.`));
  }
}

function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
}

function parseTxt(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

async function parsePdf(file: File): Promise<string> {
  try {
    // Configure PDF.js worker, if not already configured
    if (typeof pdfjsLib.GlobalWorkerOptions.workerSrc === 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.11.338/pdf.worker.min.js`;
    }
    const arrayBuffer = await readFileAsArrayBuffer(file);
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
    let textContent = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      textContent += content.items.map((item: any) => item.str).join(' ') + '\n';
    }
    return textContent;
  } catch (error) {
    console.error("Erro ao processar PDF:", error);
    throw new Error("Falha ao processar o arquivo PDF.");
  }
}

async function parseDocx(file: File): Promise<string> {
  try {
    const arrayBuffer = await readFileAsArrayBuffer(file);
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  } catch(error) {
    console.error("Erro ao processar DOCX:", error);
    throw new Error("Falha ao processar o arquivo DOCX.");
  }
}
