/**
 * Barrel publik modul Gateway.
 * Implementasi dipecah: types (tipe), view (mapper murni), client (fetch server).
 */
export * from "@/lib/gateway/types";
export { buildGatewayView } from "@/lib/gateway/view";
export { fetchGateway, fetchDecisionCatalog } from "@/lib/gateway/client";
