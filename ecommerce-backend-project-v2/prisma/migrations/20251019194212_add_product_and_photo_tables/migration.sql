-- CreateTable
CREATE TABLE "urunler" (
    "id" TEXT NOT NULL,
    "kategori_id" TEXT NOT NULL,
    "isim" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "kisa_aciklama" TEXT NOT NULL,
    "uzun_aciklama" TEXT NOT NULL,
    "fiyat" DOUBLE PRECISION NOT NULL,
    "birincil_fotograf_url" TEXT,
    "yorum_sayisi" INTEGER NOT NULL DEFAULT 0,
    "ortalama_yorum_puani" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "olusturulma_tarihi" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "guncellenme_tarihi" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "urunler_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "urun_fotograflari" (
    "id" TEXT NOT NULL,
    "urun_id" TEXT NOT NULL,
    "birincil_fotograf_mi" BOOLEAN NOT NULL DEFAULT false,
    "url" TEXT NOT NULL,
    "dosya_boyutu" INTEGER NOT NULL,
    "sira" INTEGER NOT NULL,
    "olusturulma_tarihi" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "guncellenme_tarihi" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "urun_fotograflari_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "urunler_slug_key" ON "urunler"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "urun_fotograflari_urun_id_sira_key" ON "urun_fotograflari"("urun_id", "sira");

-- AddForeignKey
ALTER TABLE "urunler" ADD CONSTRAINT "urunler_kategori_id_fkey" FOREIGN KEY ("kategori_id") REFERENCES "kategoriler"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "urun_fotograflari" ADD CONSTRAINT "urun_fotograflari_urun_id_fkey" FOREIGN KEY ("urun_id") REFERENCES "urunler"("id") ON DELETE CASCADE ON UPDATE CASCADE;
