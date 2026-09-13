import Cookies from "js-cookie";
import { PATH } from "@/commons/constants/routes";
import type { ApiError } from "./types";

export function handleUnauthorizedResponseClient(response: Response) {
  try {
    if (response.status === 401) {
      Cookies.remove("auth-token");
      window.location.href = PATH.LOGIN;
    } else {
      throw response;
    }
  } catch (error) {
    console.error("Error handling unauthorized client response:", error);
    throw response;
  }
}

export function logApiError(error: ApiError | unknown = {}) {
  const message =
    (error &&
      typeof error === "object" &&
      "errorMessage" in error &&
      error.errorMessage) ||
    (error &&
      typeof error === "object" &&
      "message" in error &&
      error.message) ||
    "An error occurred while processing your request";

  // Only show toast in browser environment
  if (typeof window !== "undefined") {
    // toast.error(String(message));
    console.log(message);
    // throw new Error
  }
}
