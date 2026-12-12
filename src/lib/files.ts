export type Item = { id: string; name: string; url: string; date: number }

const EXT = /\.(png|jpe?g|jfif|pjpeg|webp|gif|avif|apng|bmp|svg|ico|tiff?|heic|heif)$/i
const collator = new Intl.Collator('fr', { numeric: true })

export const isImage = (f: File) => !f.name.startsWith('.') && (f.type.startsWith('image/') || EXT.test(f.name))

export const sortImages = (files: File[]) =>
  files.filter(isImage).sort((a, b) => a.lastModified - b.lastModified || collator.compare(a.name, b.name))

export const toMeta = (f: File): Omit<Item, 'url'> => {
  const name = f.webkitRelativePath || f.name
  return { id: `${name}|${f.size}|${f.lastModified}`, name, date: f.lastModified }
}

export const toItem = (f: File): Item => ({ ...toMeta(f), url: URL.createObjectURL(f) })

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

export async function fromDrop(dt: DataTransfer) {
  const entries = [...dt.items].map((i) => i.webkitGetAsEntry()).filter((e): e is FileSystemEntry => !!e)
  return { files: (await Promise.all(entries.map(walk))).flat(), name: entries[0]?.name ?? '' }
}
