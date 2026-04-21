import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Address, UserProfile } from "../types/common";
import { UploadAvatarResponse } from "../api/avatar/upload/types";
import { uploadAvatarRequest } from "../api/avatar/upload";
import {
  fetchProfileRequest,
  updateProfileRequest,
  fetchProfileAddressRequest,
  createAddressRequest,
  updateAddressRequest,
  deleteAddressRequest,
} from "../api/profile";
import {
  CreateAddressInput,
  UpdateAddressInput,
  UpdateProfileInput,
} from "../api/profile/types";

const PROFILE_QUERY_KEY = ["profile", "me"];
const ADDRESS_QUERY_KEY = ["address"];

const getErrorMessage = (err: unknown) =>
  err ? (err instanceof Error ? err.message : "Something went wrong") : null;

export const useProfile = () => {
  const queryClient = useQueryClient();

  const addressQuery = useQuery<Address[], Error>({
    queryKey: ADDRESS_QUERY_KEY,
    queryFn: fetchProfileAddressRequest,
  });

  const createAddressMutation = useMutation<Address, Error, CreateAddressInput>(
    {
      mutationFn: createAddressRequest,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ADDRESS_QUERY_KEY });
      },
    },
  );

  const updateAddressMutation = useMutation<Address, Error, UpdateAddressInput>(
    {
      mutationFn: (data) => updateAddressRequest(data.id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ADDRESS_QUERY_KEY });
      },
    },
  );

  const deleteAddressMutation = useMutation<void, Error, string>({
    mutationFn: deleteAddressRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESS_QUERY_KEY });
    },
  });

  const profileQuery = useQuery<UserProfile, Error>({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: fetchProfileRequest,
  });

  const updateProfileMutation = useMutation<
    UserProfile,
    Error,
    UpdateProfileInput
  >({
    mutationFn: updateProfileRequest,
    onSuccess: (updated) => {
      queryClient.setQueryData<UserProfile>(PROFILE_QUERY_KEY, updated);
    },
  });

  const uploadAvatarMutation = useMutation<
    UploadAvatarResponse,
    Error,
    FormData
  >({
    mutationFn: uploadAvatarRequest,
    onSuccess: ({ avatar }) => {
      queryClient.setQueryData<UserProfile | undefined>(
        PROFILE_QUERY_KEY,
        (prev) => (prev ? { ...prev, avatar } : prev),
      );
    },
  });

  return {
    profile: profileQuery.data ?? null,
    profileLoading: profileQuery.isLoading,
    profileRefetching: profileQuery.isRefetching,
    profileError: profileQuery.error?.message ?? null,
    refetchProfile: profileQuery.refetch,
    updateProfile: updateProfileMutation.mutateAsync,
    updatingProfile: updateProfileMutation.isPending,
    updateProfileError: getErrorMessage(updateProfileMutation.error),
    uploadAvatar: uploadAvatarMutation.mutateAsync,
    uploadingAvatar: uploadAvatarMutation.isPending,
    uploadAvatarError: getErrorMessage(uploadAvatarMutation.error),
    addressList: addressQuery.data ?? [],
    addressListLoading: addressQuery.isLoading,
    addressListError: addressQuery.error?.message ?? null,
    refetchAddressList: addressQuery.refetch,
    createAddress: createAddressMutation.mutateAsync,
    creatingAddress: createAddressMutation.isPending,
    createAddressError: getErrorMessage(createAddressMutation.error),
    updateAddress: updateAddressMutation.mutateAsync,
    updatingAddress: updateAddressMutation.isPending,
    updateAddressError: getErrorMessage(updateAddressMutation.error),
    deleteAddress: deleteAddressMutation.mutateAsync,
    deletingAddress: deleteAddressMutation.isPending,
    deleteAddressError: getErrorMessage(deleteAddressMutation.error),
  };
};
