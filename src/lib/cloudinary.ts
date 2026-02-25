export function isCloudinaryConfigured(): boolean {
    return !!(
        process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET
    )
}

export async function uploadImage(fileBuffer: Buffer): Promise<string> {
    const { v2: cloudinary } = await import('cloudinary')

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    })

    return new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream(
                {
                    folder: 'momeys-cake',
                    resource_type: 'image',
                    transformation: [
                        { width: 800, height: 1000, crop: 'limit' },
                        { quality: 'auto', fetch_format: 'auto' },
                    ],
                },
                (error, result) => {
                    if (error || !result) {
                        reject(error || new Error('Upload failed'))
                    } else {
                        resolve(result.secure_url)
                    }
                }
            )
            .end(fileBuffer)
    })
}

export async function deleteImage(publicId: string): Promise<void> {
    const { v2: cloudinary } = await import('cloudinary')

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    })

    await cloudinary.uploader.destroy(publicId)
}
