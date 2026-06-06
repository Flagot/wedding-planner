import type { NextApiRequest, NextApiResponse } from "next";
import { put } from "@vercel/blob";
import formidable, { File } from "formidable";
import fs from "fs";
import os from "os";
import path from "path";

export const config = {
  api: {
    bodyParser: false,
  },
};

const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];
const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB keeps us under Vercel's serverless body limit
const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// When deployed to Vercel, BLOB_READ_WRITE_TOKEN is set automatically once a
// Blob store is connected. If it's missing (local dev), we save to disk instead.
const useBlobStorage = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

function parseForm(
  req: NextApiRequest,
  uploadDir: string
): Promise<{ files: formidable.Files }> {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const form = formidable({
      uploadDir,
      keepExtensions: true,
      maxFileSize: MAX_FILE_SIZE,
      filter: ({ mimetype }) =>
        Boolean(mimetype && ALLOWED_TYPES.includes(mimetype)),
    });

    form.parse(req, (err, _fields, files) => {
      if (err) reject(err);
      else resolve({ files });
    });
  });
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const uploadDir = useBlobStorage ? os.tmpdir() : LOCAL_UPLOAD_DIR;
    const { files } = await parseForm(req, uploadDir);
    const receipt = files.receipt;

    if (!receipt) {
      return res.status(400).json({ error: "No receipt file provided" });
    }

    const file = (Array.isArray(receipt) ? receipt[0] : receipt) as File;
    const ext = path.extname(file.originalFilename || "") || ".bin";
    const filename = `receipt-${Date.now()}${ext}`;

    if (useBlobStorage) {
      const data = fs.readFileSync(file.filepath);
      const blob = await put(`receipts/${filename}`, data, {
        access: "public",
        contentType: file.mimetype || undefined,
      });
      fs.rmSync(file.filepath, { force: true });
      return res.status(200).json({ url: blob.url });
    }

    const destPath = path.join(LOCAL_UPLOAD_DIR, filename);
    fs.renameSync(file.filepath, destPath);
    return res.status(200).json({ url: `/uploads/${filename}` });
  } catch (error) {
    console.error("Upload error:", error);
    return res.status(500).json({ error: "Failed to upload file" });
  }
}
