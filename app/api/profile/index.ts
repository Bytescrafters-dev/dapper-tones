import { Address, UserProfile } from "@/app/types/common";
import { CreateAddressInput, UpdateProfileInput } from "./types";

export const fetchProfileRequest = async (): Promise<UserProfile> => {
  const res = await fetch("/api/profile");
  if (res.status === 401) return null as any;
  if (!res.ok) throw new Error("Failed to fetch profile");

  const user = await res.json();
  if (!user) {
    throw new Error("Failed to fetch profile!");
  }

  return user;
};

export const updateProfileRequest = async (
  data: UpdateProfileInput,
): Promise<UserProfile> => {
  const response = await fetch("api/profile", {
    method: "PATCH",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const msg =
      (await response.json().catch(() => ({}))).message ??
      "Failed to update profile!";
    throw new Error(msg);
  }

  const user = await response.json();
  if (!user) {
    throw new Error("Failed to update profile!");
  }

  return user;
};

export const fetchProfileAddressRequest = async (): Promise<Address[]> => {
  const res = await fetch("/api/profile/address");
  if (res.status === 401) return null as any;
  if (!res.ok) throw new Error("Failed to fetch address list");

  const addressList = await res.json();
  if (!addressList) {
    throw new Error("Failed to fetch address list!");
  }

  return addressList;
};

export const createAddressRequest = async (
  data: CreateAddressInput,
): Promise<Address> => {
  const response = await fetch(`api/profile/address`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-type": "application/json",
    },
  });

  if (!response.ok) {
    const msg =
      (await response.json().catch(() => ({}))).message ??
      "Failed to create address!";
    throw new Error(msg);
  }

  const address = await response.json();
  if (!address) {
    throw new Error("Failed to create address!");
  }

  return address;
};

export const updateAddressRequest = async (
  id: string,
  data: CreateAddressInput,
): Promise<Address> => {
  const response = await fetch(`api/profile/address/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: {
      "Content-type": "application/json",
    },
  });

  if (!response.ok) {
    const msg =
      (await response.json().catch(() => ({}))).message ??
      "Failed to update address!";
    throw new Error(msg);
  }

  const address = await response.json();
  if (!address) {
    throw new Error("Failed to update address!");
  }

  return address;
};

export const deleteAddressRequest = async (id: string): Promise<void> => {
  const response = await fetch(`api/profile/address/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const msg =
      (await response.json().catch(() => ({}))).message ??
      "Failed to delete address!";
    throw new Error(msg);
  }
};
