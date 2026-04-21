"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlusIcon, Pencil, Trash2, Loader2Icon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProfile } from "@/app/hooks/useProfile";
import { Address } from "@/app/types/common";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

const ADDRESS_LABELS = ["Home", "Work", "Other"] as const;

const addressSchema = z.object({
  label: z.enum(ADDRESS_LABELS),
  address1: z.string().min(1, "Address 1 is required"),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  country: z.string().min(1, "Country is required"),
  isDefault: z.boolean(),
});

type AddressForm = z.infer<typeof addressSchema>;

export function AddressBook() {
  //const [addresses, setAddresses] = useState<Address[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const {
    addressList,
    addressListLoading,
    addressListError,
    createAddress,
    creatingAddress,
    createAddressError,
    updateAddress,
    updatingAddress,
    updateAddressError,
    deleteAddress,
    deletingAddress,
    deleteAddressError,
  } = useProfile();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: { label: "Home", isDefault: false },
  });

  const openAdd = () => {
    reset({
      label: "Home",
      address1: "",
      address2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      isDefault: false,
    });
    setEditingAddress(null);
    setDialogOpen(true);
  };

  const openEdit = (address: Address) => {
    console.log(address);
    reset({
      label: (address.label as AddressForm["label"]) ?? "Other",
      address1: address.address1,
      address2: address.address2 ?? "",
      city: address.city,
      state: address.state ?? "",
      postalCode: address.postalCode,
      country: address.country,
      isDefault: address.isDefault,
    });
    setEditingAddress(address);
    setDialogOpen(true);
  };

  const onSubmit = async (values: AddressForm) => {
    if (editingAddress) {
      submitEditAddress(values);
    } else {
      submitCreateAddress(values);
    }
  };

  const submitEditAddress = async (values: AddressForm) => {
    const editedAddress: Omit<Address, "storeUserId"> = {
      ...values,
      id: editingAddress?.id ?? "",
      address2: values.address2 ?? null,
    };

    try {
      await updateAddress(editedAddress);
      toast.success("Address updated successfully!");
    } catch {
    } finally {
      setDialogOpen(false);
    }
  };

  const submitCreateAddress = async (values: AddressForm) => {
    if (!values.isDefault) {
      if (!(addressList.length > 0)) values.isDefault = true;
    }

    const newAddress: Omit<Address, "id" | "storeUserId"> = {
      ...values,
      address2: values.address2 ?? null,
    };
    try {
      await createAddress(newAddress);
      toast.success("Address added successfully!");
    } catch {
    } finally {
      setDialogOpen(false);
    }
  };

  const remove = async (id: string) => {
    try {
      await deleteAddress(id);
      toast.success("Address deleted successfully!");
    } catch {}
  };

  useEffect(() => {
    if (addressListError)
      toast.error(addressListError || "Failed to load address list!");

    if (createAddressError)
      toast.error(createAddressError || "Failed to add address!");

    if (updateAddressError)
      toast.error(updateAddressError || "Failed to update address!");

    if (deleteAddressError)
      toast.error(deleteAddressError || "Failed to delete address!");
  }, [
    addressListError,
    createAddressError,
    updateAddressError,
    deleteAddressError,
  ]);

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Addresses</CardTitle>
          <Button size="sm" variant="outline" onClick={openAdd}>
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Address
          </Button>
        </CardHeader>

        {addressListLoading ? (
          <>
            <Separator />
            <CardContent className="grid gap-4 p-6">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </CardContent>
          </>
        ) : (
          addressList.length > 0 && (
            <>
              <Separator />
              <CardContent className="p-0">
                {addressList.map((address, index) => (
                  <div key={address.id}>
                    <div className="flex items-start justify-between p-6">
                      <div className="grid gap-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{address.label}</Badge>
                          {address.isDefault && (
                            <Badge variant="default">Default</Badge>
                          )}
                        </div>
                        <span className="text-sm mt-1">{address.address1}</span>
                        {address.address2 && (
                          <span className="text-sm">{address.address2}</span>
                        )}
                        <span className="text-sm">
                          {address.city}, {address.state} {address.postalCode}
                        </span>
                        <span className="text-sm">{address.country}</span>
                      </div>
                      <div className="flex gap-1">
                        {!address.isDefault && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-xs"
                            onClick={() => {}}
                          >
                            Set Default
                          </Button>
                        )}
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => openEdit(address)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => remove(address.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    {index < addressList.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </>
          )
        )}
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingAddress ? "Edit Address" : "Add Address"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-1">
                <Label className="text-xs uppercase text-muted-foreground">
                  Label
                </Label>
                <Select
                  value={watch("label")}
                  onValueChange={(v) =>
                    setValue("label", v as AddressForm["label"])
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select label" />
                  </SelectTrigger>
                  <SelectContent>
                    {ADDRESS_LABELS.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1">
                <div className="flex items-center space-x-2 justify-end">
                  <Switch
                    id="default-address"
                    checked={watch("isDefault")}
                    onCheckedChange={(value) => setValue("isDefault", value)}
                  />
                  <Label htmlFor="default-address">Default address</Label>
                </div>
              </div>
            </div>

            <div className="grid gap-1">
              <Label className="text-xs uppercase text-muted-foreground">
                Address 1
              </Label>
              <Input placeholder="123 Main St" {...register("address1")} />
              {errors.address1 && (
                <span className="text-xs text-destructive">
                  {errors.address1.message}
                </span>
              )}
            </div>

            <div className="grid gap-1">
              <Label className="text-xs uppercase text-muted-foreground">
                Address 2
              </Label>
              <Input
                placeholder="Apt, suite, etc. (optional)"
                {...register("address2")}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-1">
                <Label className="text-xs uppercase text-muted-foreground">
                  City
                </Label>
                <Input placeholder="City" {...register("city")} />
                {errors.city && (
                  <span className="text-xs text-destructive">
                    {errors.city.message}
                  </span>
                )}
              </div>
              <div className="grid gap-1">
                <Label className="text-xs uppercase text-muted-foreground">
                  State
                </Label>
                <Input placeholder="State" {...register("state")} />
                {errors.state && (
                  <span className="text-xs text-destructive">
                    {errors.state.message}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-1">
                <Label className="text-xs uppercase text-muted-foreground">
                  Postal Code
                </Label>
                <Input placeholder="00000" {...register("postalCode")} />
                {errors.postalCode && (
                  <span className="text-xs text-destructive">
                    {errors.postalCode.message}
                  </span>
                )}
              </div>
              <div className="grid gap-1">
                <Label className="text-xs uppercase text-muted-foreground">
                  Country
                </Label>
                <Input placeholder="Country" {...register("country")} />
                {errors.country && (
                  <span className="text-xs text-destructive">
                    {errors.country.message}
                  </span>
                )}
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={creatingAddress || updatingAddress}
              >
                {(creatingAddress || updatingAddress) && (
                  <Loader2Icon className="animate-spin mr-1 h-4 w-4" />
                )}
                {editingAddress ? "Save Changes" : "Add Address"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
