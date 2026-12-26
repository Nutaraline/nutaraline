import type { PackageId } from "./types";

export const PACKAGES: Array<{
  id: PackageId;
  name: string;
  desc: string;
  priceLabel: string;
}> = [
  {
    id: "saldo",
    name: "Saldo Prabayar",
    desc: "Bayar sesuai pemakaian · Saldo tanpa kadaluwarsa.",
    priceLabel: "Mulai Rp10.000",
  },
  {
    id: "unlimited10",
    name: "NutaraPass 10 Hari",
    desc: "Akses semua model NutaraPass Pool dengan Limit Harian.",
    priceLabel: "Rp 20.000",
  },
];

export const FLEX_MODELS = [
  { id: "deepseek-v4.1-flash-1017:flex", name: "DeepSeek V4.1 Flash 1017 Flex" },
  { id: "glm-5.3", name: "GLM 5.3" },
  { id: "gpt-oss-120b", name: "GPT-OSS 120B Flex" },
  { id: "mercury-3", name: "Mercury 3" },
  { id: "nutaraline-auto", name: "Nutaraline Auto" },
  { id: "qwen3.8-27b-fast", name: "Qwen 3.8 27B Fast Flex" },
  { id: "qwen3.8-27b", name: "Qwen 3.8 27B Flex" },
];

export const BONUS_MODELS = [
  {
    id: "deepseek-v4.1-flash-1017",
    name: "DeepSeek V4.1 Flash 1017 LoRA",
    note: "Kuota bonus 10.000.000 token/hari",
  },
];
