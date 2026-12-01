/*
 * Sends a stay enquiry. This is the single seam the UI talks to: when Firebase
 * is set up, replace the body of `submitEnquiry` with the Firestore write
 * (e.g. `addDoc(collection(db, "enquiries"), { ...enquiry, createdAt: serverTimestamp() })`).
 * Callers don't change: resolve on success, throw on failure.
 */

import type { StayRequest } from "@/lib/booking";

export type Enquiry = StayRequest & { nights: number };

export async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  // TODO(firebase): persist `enquiry`. Until then, simulate a short network round-trip.
  void enquiry;
  await new Promise((resolve) => setTimeout(resolve, 600));
}
