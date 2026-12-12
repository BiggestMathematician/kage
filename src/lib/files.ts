export type Item = { id: string; name: string; url: string; date: number }

const EXT = /\.(png|jpe?g|jfif|pjpeg|webp|gif|avif|apng|bmp|svg|ico|tiff?|heic|heif)$/i
const collator = new Intl.Collator('fr', { numeric: true })

export const isImage = (f: File) => !f.name.startsWith('.') && (f.type.startsWith('image/') || EXT.test(f.name))

export function toItems(files: File[]): Item[] {
  return files
    .filter(isImage)
    .sort((a, b) => a.lastModified - b.lastModified || collator.compare(a.name, b.name))
    .map((f, i) => ({ id: `${i}:${f.name}`, name: f.webkitRelativePath || f.name, url: URL.createObjectURL(f), date: f.lastModified }))
}

async function walk(entry: FileSystemEntry): Promise<File[]> {
  if (entry.isFile) return [await new Promise<File>((res, rej) => (entry as FileSystemFileEntry).file(res, rej))]
  const reader = (entry as FileSystemDirectoryEntry).createReader()
  const out: File[] = []
  for (;;) {
    const batch = await new Promise<FileSystemEntry[]>((res, rej) => reader.readEntries(res, rej))
    if (!batch.length) return out
    for (const e of batch) out.push(...(await walk(e)))
  }
}

export async function fromDrop(dt: DataTransfer): Promise<File[]> {
  const entries = [...dt.items].map((i) => i.webkitGetAsEntry()).filter((e): e is FileSystemEntry => !!e)
  return (await Promise.all(entries.map(walk))).flat()
}
