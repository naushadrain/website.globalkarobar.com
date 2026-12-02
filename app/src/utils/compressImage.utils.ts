export const compressImageToBase64 = (
  file: File,
  maxSizeKB = 900,
  maxWidth = 1024,
  maxHeight = 1024
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const reader = new FileReader()

    reader.onload = () => {
      img.src = reader.result as string
    }

    reader.onerror = reject
    reader.readAsDataURL(file)

    img.onload = async () => {
      let { width, height } = img

      // Maintain aspect ratio
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height)
        width = Math.round(width * ratio)
        height = Math.round(height * ratio)
      }

      const canvas = document.createElement("canvas")
      canvas.width = width
      canvas.height = height

      const ctx = canvas.getContext("2d")!
      ctx.drawImage(img, 0, 0, width, height)

      let quality = 0.8
      const minQuality = 0.3
      let base64: string | null = null

      while (quality >= minQuality) {
        const dataUrl = canvas.toDataURL("image/jpeg", quality)

        // Convert Base64 → size
        const sizeKB = Math.round((dataUrl.length * 3) / 4 / 1024)

        if (sizeKB <= maxSizeKB) {
          base64 = dataUrl
          break
        }

        quality -= 0.1
      }

      if (!base64) {
        reject("Unable to compress image below 900KB")
      } else {
        resolve(base64)
      }
    }

    img.onerror = reject
  })
}
