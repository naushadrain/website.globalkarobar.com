

import { BACKEND_URL } from "../src/constant/constant";
import { privateRequest, publicRequest } from "./request";

export async function FETCHER<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BACKEND_URL}/${endpoint}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch ${endpoint}`);
  }

  return res.json();
}

export const fetchGlobal = async (endpoint: string) => {
  const res = await publicRequest.get(endpoint);
  return res?.data?.data;
};

export const fetchPrivate = async (endpoint: string) => {
  const res = await privateRequest.get(endpoint);
  return res?.data?.data;
}


export const postGlobal = async (endpoint: string, data: any) => {
  const res = await publicRequest.post(endpoint, data);
  return res?.data
};

export const postPrivate = async (endpoint: string, data: any) => {
  const res = await privateRequest.post(endpoint, data);
  return res?.data
};

export const deleteGlobalPrivate = async (endpoint: string) => {
  const res = await privateRequest.delete(endpoint);
  return res?.data
};

export const patchGlobalPrivate = async (endpoint: string, data: any) => {
  const res = await privateRequest.patch(endpoint, data);
  return res?.data
};

