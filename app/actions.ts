'use server'
import mammoth from 'mammoth';

export async function extractWordText(formData: FormData) {
  const file = formData.get('file') as File;
  if (!file) {
    throw new Error('No file provided');
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  
  try {
    const result = await mammoth.extractRawText({ buffer });
    if (!result || !result.value) {
      throw new Error("Document is empty or unsupported format.");
    }
    return result.value;
  } catch (error) {
    console.error("Mammoth error:", error);
    throw new Error("Failed to parse Word document. If this is an older .doc file, please resave it as .docx and try again.");
  }
}
