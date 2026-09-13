"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { PATH } from "@/commons/constants/routes";

export async function getHeadersForServer() {
  const headerList = await headers();
  const headerObj = Object.fromEntries(headerList.entries());

  const selectedKeys = [
    "host",
    "cookie",
    "x-forwarded-for",
    "x-real-ip",
    "user-agent",
    "referer",
    "authorization",
    "content-type",
    "origin",
  ] as const;

  const selectedHeaders = selectedKeys.reduce(
    (obj, key) => {
      if (key in headerObj) {
        obj[key] = headerObj[key];
      }
      return obj;
    },
    {} as Record<(typeof selectedKeys)[number], string>,
  );

  return selectedHeaders;
}

export async function handleUnauthorizedResponseServer(response: Response) {
  console.log("Handling unauthorized response on server", response.status);
  if (response.status === 401) {
    redirect(PATH.LOGOUT);
  } else {
    throw response;
  }
}
