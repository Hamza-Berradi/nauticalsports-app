import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { v4 as uuidv4 } from 'uuid';
import * as path from 'path';

@Injectable()
export class StorageService {
    private readonly logger = new Logger(StorageService.name);
    private s3Client: S3Client;
    private bucket: string;
    private region: string;
    private endpoint: string;

    constructor(private configService: ConfigService) {
        this.region = this.configService.get<string>('SPACES_REGION') || 'fra1';
        this.endpoint = this.configService.get<string>('SPACES_ENDPOINT') || `https://${this.region}.digitaloceanspaces.com`;
        this.bucket = this.configService.get<string>('SPACES_BUCKET') || 'nauticalsports';

        this.s3Client = new S3Client({
            endpoint: this.endpoint,
            region: this.region,
            credentials: {
                accessKeyId: this.configService.get<string>('SPACES_KEY') || '',
                secretAccessKey: this.configService.get<string>('SPACES_SECRET') || '',
            },
        });
    }

    /**
     * Uploads a file to DigitalOcean Spaces
     * @param file The file object from Multer
     * @param folder The folder path within the bucket (optional)
     * @returns The public URL of the uploaded file
     */
    async uploadFile(file: Express.Multer.File, folder: string = 'uploads'): Promise<string> {
        const filename = `${uuidv4()}${path.extname(file.originalname)}`;
        const key = `${folder}/${filename}`;

        try {
            const upload = new Upload({
                client: this.s3Client,
                params: {
                    Bucket: this.bucket,
                    Key: key,
                    Body: file.buffer,
                    ContentType: file.mimetype,
                    ACL: 'public-read', // Make file publicly accessible
                },
            });

            await upload.done();

            // Construct public URL
            // If endpoint contains bucket name (virtual-hosted style), use standard format
            // Otherwise path-style: endpoint/bucket/key
            // Spaces commonly uses: https://bucket.region.digitaloceanspaces.com/key
            const publicUrl = `https://${this.bucket}.${this.region}.digitaloceanspaces.com/${key}`;

            this.logger.log(`File uploaded successfully: ${publicUrl}`);
            return publicUrl;
        } catch (error) {
            this.logger.error(`File upload failed: ${error.message}`, error.stack);
            throw new Error(`File upload failed: ${error.message}`);
        }
    }
}
