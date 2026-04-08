import JSZip from 'jszip';

export async function processFiles(files: FileList | File[]): Promise<{name: string, blob: Blob}[]> {
  const results: {name: string, blob: Blob}[] = [];
  
  for (const file of Array.from(files)) {
    if (file.type === 'audio/mpeg' || file.name.endsWith('.mp3')) {
      results.push({ name: file.name.replace('.mp3', ''), blob: file });
    } else if (file.type === 'application/zip' || file.name.endsWith('.zip')) {
      const zip = new JSZip();
      const content = await zip.loadAsync(file);
      
      for (const [filename, zipEntry] of Object.entries(content.files)) {
        if (!zipEntry.dir && filename.endsWith('.mp3')) {
          const blob = await zipEntry.async('blob');
          const cleanName = filename.split('/').pop()?.replace('.mp3', '') || 'Unknown';
          results.push({ name: cleanName, blob });
        }
      }
    }
  }
  return results;
}