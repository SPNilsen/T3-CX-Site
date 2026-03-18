import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getAuthReq() {
  const token = localStorage.getItem("cx_hub_token");
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}
