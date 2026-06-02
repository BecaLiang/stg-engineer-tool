-- CreateTable
CREATE TABLE "CustomerSpecifications" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "customerName" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "fileId" TEXT NOT NULL,
    "chunkIndex" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "pageNumber" INTEGER,
    "embedding" vector(768),

    CONSTRAINT "CustomerSpecifications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CustomerSpecifications_customerName_idx" ON "CustomerSpecifications"("customerName");

-- CreateIndex
CREATE INDEX "CustomerSpecifications_fileName_idx" ON "CustomerSpecifications"("fileName");

-- CreateIndex
CREATE INDEX "CustomerSpecifications_pageNumber_idx" ON "CustomerSpecifications"("pageNumber");

-- AddForeignKey
ALTER TABLE "CustomerSpecifications" ADD CONSTRAINT "CustomerSpecifications_fileId_fkey" FOREIGN KEY ("fileId") REFERENCES "File"("id") ON DELETE CASCADE ON UPDATE CASCADE;
