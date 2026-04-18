/*
  Warnings:

  - You are about to drop the column `cantidad` on the `Medicamento` table. All the data in the column will be lost.
  - Added the required column `precio` to the `Medicamento` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stock` to the `Medicamento` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Medicamento" DROP COLUMN "cantidad",
ADD COLUMN     "categoria" TEXT,
ADD COLUMN     "precio" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "stock" INTEGER NOT NULL;
