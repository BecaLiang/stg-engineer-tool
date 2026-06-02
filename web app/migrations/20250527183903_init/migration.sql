-- CreateExtension
CREATE EXTENSION IF NOT EXISTS "vector";

-- CreateEnum
CREATE TYPE "EQStatus" AS ENUM ('Pending', 'Reviewing', 'Closed');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "email" TEXT,
    "username" TEXT,
    "isAdmin" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EQ" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "customerName" TEXT NOT NULL,
    "engineerName" TEXT,
    "customerPN" TEXT[],
    "factoryPN" TEXT[],
    "stgPN" TEXT[],
    "baseMaterial" TEXT,
    "solderMask" TEXT,
    "viaPluggingType" TEXT,
    "panelSize" TEXT,
    "status" "EQStatus",
    "stgSignatureDate" TIMESTAMP(3),
    "stgSignatures" TEXT[],
    "customerSignatureDate" TIMESTAMP(3),
    "customerSignatures" TEXT[],
    "fileName" TEXT NOT NULL,
    "originalFileId" TEXT,

    CONSTRAINT "EQ_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Question" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "no" TEXT NOT NULL,
    "description" TEXT,
    "descriptionEmbedding" vector(768),
    "suggestion" TEXT,
    "customerResponse" TEXT,
    "EQId" TEXT NOT NULL,

    CONSTRAINT "Question_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "File" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "uploadUrl" TEXT NOT NULL,

    CONSTRAINT "File_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Logs" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "message" TEXT NOT NULL,
    "level" TEXT NOT NULL,

    CONSTRAINT "Logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Auth" (
    "id" TEXT NOT NULL,
    "userId" TEXT,

    CONSTRAINT "Auth_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthIdentity" (
    "providerName" TEXT NOT NULL,
    "providerUserId" TEXT NOT NULL,
    "providerData" TEXT NOT NULL DEFAULT '{}',
    "authId" TEXT NOT NULL,

    CONSTRAINT "AuthIdentity_pkey" PRIMARY KEY ("providerName","providerUserId")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_QuestionDescriptionImages" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_QuestionSuggestionImages" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_QuestionCustomerResponseImages" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "EQ_originalFileId_key" ON "EQ"("originalFileId");

-- CreateIndex
CREATE INDEX "EQ_customerName_idx" ON "EQ"("customerName");

-- CreateIndex
CREATE INDEX "EQ_fileName_idx" ON "EQ"("fileName");

-- CreateIndex
CREATE INDEX "EQ_engineerName_idx" ON "EQ"("engineerName");

-- CreateIndex
CREATE INDEX "EQ_status_idx" ON "EQ"("status");

-- CreateIndex
CREATE INDEX "Question_EQId_idx" ON "Question"("EQId");

-- CreateIndex
CREATE INDEX "Question_no_idx" ON "Question"("no");

-- CreateIndex
CREATE UNIQUE INDEX "Auth_userId_key" ON "Auth"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_id_key" ON "Session"("id");

-- CreateIndex
CREATE INDEX "Session_userId_idx" ON "Session"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "_QuestionDescriptionImages_AB_unique" ON "_QuestionDescriptionImages"("A", "B");

-- CreateIndex
CREATE INDEX "_QuestionDescriptionImages_B_index" ON "_QuestionDescriptionImages"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_QuestionSuggestionImages_AB_unique" ON "_QuestionSuggestionImages"("A", "B");

-- CreateIndex
CREATE INDEX "_QuestionSuggestionImages_B_index" ON "_QuestionSuggestionImages"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_QuestionCustomerResponseImages_AB_unique" ON "_QuestionCustomerResponseImages"("A", "B");

-- CreateIndex
CREATE INDEX "_QuestionCustomerResponseImages_B_index" ON "_QuestionCustomerResponseImages"("B");

-- AddForeignKey
ALTER TABLE "EQ" ADD CONSTRAINT "EQ_originalFileId_fkey" FOREIGN KEY ("originalFileId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Question" ADD CONSTRAINT "Question_EQId_fkey" FOREIGN KEY ("EQId") REFERENCES "EQ"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Auth" ADD CONSTRAINT "Auth_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthIdentity" ADD CONSTRAINT "AuthIdentity_authId_fkey" FOREIGN KEY ("authId") REFERENCES "Auth"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Auth"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_QuestionDescriptionImages" ADD CONSTRAINT "_QuestionDescriptionImages_A_fkey" FOREIGN KEY ("A") REFERENCES "File"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_QuestionDescriptionImages" ADD CONSTRAINT "_QuestionDescriptionImages_B_fkey" FOREIGN KEY ("B") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_QuestionSuggestionImages" ADD CONSTRAINT "_QuestionSuggestionImages_A_fkey" FOREIGN KEY ("A") REFERENCES "File"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_QuestionSuggestionImages" ADD CONSTRAINT "_QuestionSuggestionImages_B_fkey" FOREIGN KEY ("B") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_QuestionCustomerResponseImages" ADD CONSTRAINT "_QuestionCustomerResponseImages_A_fkey" FOREIGN KEY ("A") REFERENCES "File"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_QuestionCustomerResponseImages" ADD CONSTRAINT "_QuestionCustomerResponseImages_B_fkey" FOREIGN KEY ("B") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;
