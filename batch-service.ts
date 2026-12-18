import { db } from "./firebaseConfig";
import { runTransaction, doc, collection, query, where, getDocs } from "firebase/firestore";

/**
 * Interface untuk data Batch
 */
export interface BatchDocument {
  batchId: number;
  currentCount: number;
  maxSlot: number;
  status: "OPEN" | "FULL";
}

/**
 * Interface untuk data Order
 */
export interface OrderDocument {
  orderId: string;
  customerName: string;
  phone: string;
  paymentStatus: "PAID" | "PENDING";
  queueNumber?: number;
  batchNumber?: number;
  slotNumber?: number;
  timestamp?: Date | string;
}

/**
 * Logika Backend / Cloud Function (Firestore Transaction)
 * Memproses order yang telah dibayar, mengalokasikan nomor antrean, slot batch (maks 20),
 * dan otomatis membuka batch baru saat kuota 20 terpenuhi.
 */
export async function processPaidOrder(orderId: string, orderData: Partial<OrderDocument>) {
  return await runTransaction(db, async (transaction) => {
    // 1. Cari batch yang statusnya OPEN dan masih memiliki slot (< 20)
    const batchQuery = query(
      collection(db, "batches"),
      where("status", "==", "OPEN")
    );
    const querySnapshot = await getDocs(batchQuery);

    let activeBatchDoc: any;
    let activeBatchData: BatchDocument;

    if (querySnapshot.empty) {
      // Jika belum ada batch terbuka, buat Batch 1
      const newBatchRef = doc(collection(db, "batches"));
      activeBatchData = { batchId: 1, currentCount: 0, maxSlot: 20, status: "OPEN" };
      transaction.set(newBatchRef, activeBatchData);
      activeBatchDoc = newBatchRef;
    } else {
      activeBatchDoc = querySnapshot.docs[0].ref;
      activeBatchData = querySnapshot.docs[0].data() as BatchDocument;
    }

    // 2. Alokasikan slot antrean
    const newCount = activeBatchData.currentCount + 1;
    const isFull = newCount >= 20;

    // Update data batch
    transaction.update(activeBatchDoc, {
      currentCount: newCount,
      status: isFull ? "FULL" : "OPEN"
    });

    // Simpan order dengan nomor batch dan slot yang didapat
    const orderRef = doc(db, "orders", orderId);
    const orderPayload = {
      ...orderData,
      orderId,
      paymentStatus: "PAID",
      queueNumber: newCount,
      batchNumber: activeBatchData.batchId,
      slotNumber: newCount,
      timestamp: new Date()
    };
    transaction.set(orderRef, orderPayload);

    // 3. Jika batch penuh, buat batch baru untuk antrean berikutnya
    if (isFull) {
      const nextBatchRef = doc(collection(db, "batches"));
      transaction.set(nextBatchRef, {
        batchId: activeBatchData.batchId + 1,
        currentCount: 0,
        maxSlot: 20,
        status: "OPEN"
      });
    }

    return orderPayload;
  });
}

/**
 * Format Pesan Notifikasi Otomatis ke Pembeli (WhatsApp / Email)
 */
export function generateNotificationMessage(data: {
  customerName: string;
  orderId: string;
  batchNumber: number;
  slotNumber: number;
  queueNumber?: number;
}): string {
  const queueNo = data.queueNumber || data.slotNumber;
  return `Konfirmasi Pemesanan Buku Waste Management Genesis

Halo ${data.customerName},
Pembayaran Anda telah kami terima.

No. Antrean: #${queueNo}
Status Batch: Batch ${data.batchNumber} (Slot ke-${data.slotNumber} dari 20)

Catatan: Buku fisik dicetak per batch 20 eksemplar. Saat kuota 20 orang pada batch Anda terpenuhi, proses cetak dan pengiriman ke alamat Anda akan segera diproses.

Pantau status progres batch di: https://sampahku.com/order`;
}
