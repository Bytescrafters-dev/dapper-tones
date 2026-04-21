import { Address, UserProfile } from "@/app/types/common";

export type UpdateProfileInput = Pick<
  UserProfile,
  "firstName" | "lastName" | "phone"
>;

export type CreateAddressInput = Partial<Address>;
export type UpdateAddressInput = Partial<Omit<Address, "id">> & { id: string };
