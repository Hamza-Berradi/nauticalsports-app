import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Storage } from '@google-cloud/storage';
import { v4 as uuidv4 } from 'uuid';
import * as path from 'path';

/**
 * Service to handle file uploads to Google Cloud Storage (GCS).
 */
@Injectable()
export class StorageService {
    private readonly logger = new Logger(StorageService.name);
    private storage: Storage;
    private bucketName: string;

    constructor(private configService: ConfigService) {
        // If running in Cloud Run, authentication is automatic (via service account).
        // Locally, it looks for GOOGLE_APPLICATION_CREDENTIALS json file.
        this.storage = new Storage();
        this.bucketName = this.configService.get<string>('GCS_BUCKET_NAME') || 'nauticalsports-assets';
    }

    /**
     * Uploads a file to Google Cloud Storage.
     * @param file The file object from Multer
     * @param folder The folder path within the bucket (optional)
     * @returns The public URL of the uploaded file
     */
    async uploadFile(file: Express.Multer.File, folder: string = 'uploads'): Promise<string> {
        const filename = `${uuidv4()}${path.extname(file.originalname)}`;
        const destination = `${folder}/${filename}`;
        const bucket = this.storage.bucket(this.bucketName);
        const blob = bucket.file(destination);

        return new Promise((resolve, reject) => {
            const blobStream = blob.createWriteStream({
                resumable: false,
                gzip: true, // Compress content
                metadata: {
                    cacheControl: 'public, max-age=31536000',
                },
            });

            blobStream.on('error', (err) => {
                this.logger.error(`GCS upload error: ${err.message}`, err.stack);
                reject(err);
            });

            blobStream.on('finish', () => {
                // The public URL can be constructed directly.
                // NOTE: The bucket must be configured to allow public access (Uniform Bucket Level Access + IAM AllUsers:LegacyObjectReader or Storage Object Viewer)
                const publicUrl = `https://storage.googleapis.com/${this.bucketName}/${destination}`;
                this.logger.log(`File uploaded to GCS: ${publicUrl}`);
                resolve(publicUrl);
            });

            blobStream.end(file.buffer);
        });
    }
}
