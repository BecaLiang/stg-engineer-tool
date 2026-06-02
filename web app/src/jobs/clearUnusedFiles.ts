import { prisma } from "wasp/server";
import { deleteFileFromS3 } from "../server/actions/s3Utils";

export const clearUnusedFiles = async () => {
  const files = await prisma.file.findMany({
    where: {
      AND: [
        { questionDescriptionOf: { none: {} } },
        { questionSuggestionOf: { none: {} } },
        { questionCustomerResponseOf: { none: {} } },
        { eqOriginal: null },
      ],
    },
  });

  if (files.length > 0) {
    for (const file of files) {
      await deleteFileFromS3({ key: file.key });
      await prisma.file.delete({
        where: { id: file.id },
      });
    }
  }
  console.log(`Cleared unused files: ${files.length}`);
};