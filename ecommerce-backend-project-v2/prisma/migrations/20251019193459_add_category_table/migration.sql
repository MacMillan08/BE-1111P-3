-- CreateTable
CREATE TABLE "kategoriler" (
    "id" TEXT NOT NULL,
    "isim" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "sira" INTEGER NOT NULL,
    "olusturulma_tarihi" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "guncellenme_tarihi" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "kategoriler_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "kategoriler_slug_key" ON "kategoriler"("slug");
