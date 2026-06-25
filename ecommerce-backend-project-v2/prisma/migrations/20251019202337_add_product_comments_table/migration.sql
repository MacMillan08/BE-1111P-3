-- CreateTable
CREATE TABLE "urun_yorumlari" (
    "id" TEXT NOT NULL,
    "kullanici_id" TEXT NOT NULL,
    "urun_id" TEXT NOT NULL,
    "baslik" TEXT,
    "icerik" TEXT,
    "degerlendirme" INTEGER NOT NULL,
    "olusturulma_tarihi" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "guncellenme_tarihi" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "urun_yorumlari_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "urun_yorumlari" ADD CONSTRAINT "urun_yorumlari_kullanici_id_fkey" FOREIGN KEY ("kullanici_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "urun_yorumlari" ADD CONSTRAINT "urun_yorumlari_urun_id_fkey" FOREIGN KEY ("urun_id") REFERENCES "urunler"("id") ON DELETE CASCADE ON UPDATE CASCADE;
