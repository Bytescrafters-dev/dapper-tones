"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useProfile } from "@/app/hooks/useProfile";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useGetCart } from "@/app/hooks/useCart";
import { env } from "@/lib/env";

const CART_ITEMS = [
  {
    id: 1,
    name: "Classic Leather Wallet",
    variant: "Brown / Medium",
    quantity: 1,
    price: 89.99,
    image: "/DapperTonesLogo.png",
  },
  {
    id: 2,
    name: "Slim Card Holder",
    variant: "Black / One Size",
    quantity: 2,
    price: 34.99,
    image: "/DapperTonesLogo.png",
  },
];

const SHIPPING_OPTIONS = [
  {
    id: "standard",
    label: "Standard Shipping",
    duration: "5–7 business days",
    price: 0,
  },
  {
    id: "express",
    label: "Express Shipping",
    duration: "2–3 business days",
    price: 9.99,
  },
  {
    id: "overnight",
    label: "Overnight Shipping",
    duration: "Next business day",
    price: 24.99,
  },
];

const addressSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  address1: z.string().min(1, "Address 1 is required"),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  country: z.string().min(1, "Country is required"),
});

type AddressForm = z.infer<typeof addressSchema>;
const STORE_SLUG = env.STORE_SLUG;

export default function CheckoutPage() {
  const [shipping, setShipping] = useState("standard");
  const [coupon, setCoupon] = useState("");
  const [selectedAddress, setSelectedAddress] = useState("");
  const { data, isLoading } = useGetCart(STORE_SLUG);
  const {
    profile,
    profileLoading,
    profileError,
    addressList,
    addressListLoading,
    addressListError,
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
  });

  const products = data?.items ?? [];

  useEffect(() => {
    if (addressList && addressList.length > 0) {
      const defaultAddress = addressList.find((addr) => addr.isDefault);
      const shippingAddress = defaultAddress || addressList[0];
      setSelectedAddress(shippingAddress.id);

      setValue("address1", shippingAddress.address1);
      setValue("address2", shippingAddress.address2 ?? "");
      setValue("city", shippingAddress.city);
      setValue("state", shippingAddress.state ?? "");
      setValue("postalCode", shippingAddress.postalCode);
      setValue("country", shippingAddress.country);
    }
  }, [addressList]);

  useEffect(() => {
    if (profile) {
      setValue("firstName", profile.firstName);
      setValue("lastName", profile.lastName);
      setValue("email", profile.email);
      setValue("phone", profile.phone);
    }
  }, [profile]);

  useEffect(() => {
    if (profileError) toast.error(profileError);

    if (addressListError) toast.error(addressListError);
  }, [profileError, addressListError]);

  useEffect(() => {
    if (selectedAddress && selectedAddress !== "") {
      const defaultAddress = addressList.find(
        (addr) => addr.id === selectedAddress,
      );
      if (defaultAddress) {
        setValue("address1", defaultAddress.address1);
        setValue("address2", defaultAddress.address2 ?? "");
        setValue("city", defaultAddress.city);
        setValue("state", defaultAddress.state ?? "");
        setValue("postalCode", defaultAddress.postalCode);
        setValue("country", defaultAddress.country);
      }
    }
  }, [selectedAddress]);

  const subtotal =
    products.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0) /
    100.0;
  const shippingCost =
    SHIPPING_OPTIONS.find((o) => o.id === shipping)?.price ?? 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
          {/* ── Left Column ── */}
          <div className="space-y-6">
            {/* Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">Phone (optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+61 150 847 546"
                    {...register("phone")}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <RadioGroup
                    value={selectedAddress}
                    onValueChange={setSelectedAddress}
                  >
                    {addressList.map((address) => (
                      <label
                        key={address.id}
                        htmlFor={address.id}
                        className="flex items-center justify-between rounded-lg border px-4 py-3 cursor-pointer has-data-[state=checked]:border-primary transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value={address.id} id={address.id} />
                          <div>
                            <p className="text-sm">
                              {`${address.address1} ${address.address2 ?? ""}`}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {`${address.city}, ${address.state} ${address.postalCode}, ${address.country}`}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {address.isDefault && (
                            <Badge variant="default">Default</Badge>
                          )}
                          <Badge variant="secondary">{address.label}</Badge>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="firstName">First name</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        {...register("firstName")}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="lastName">Last name</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        {...register("lastName")}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="address1">Address line 1</Label>
                    <Input
                      id="address1"
                      placeholder="123 Main St"
                      {...register("address1")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="address2">Address line 2</Label>
                    <Input
                      id="address2"
                      placeholder="Apt, suite, etc. (optional)"
                      {...register("address2")}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        placeholder="New York"
                        {...register("city")}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="zip">ZIP / Postal code</Label>
                      <Input
                        id="zip"
                        placeholder="10001"
                        {...register("postalCode")}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="state">State / Province</Label>
                      <Input
                        id="state"
                        placeholder="NY"
                        {...register("state")}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Country</Label>
                      <Input
                        id="state"
                        placeholder="NY"
                        {...register("country")}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Method */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Shipping Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={shipping}
                  onValueChange={setShipping}
                  className="space-y-3"
                >
                  {SHIPPING_OPTIONS.map((option) => (
                    <label
                      key={option.id}
                      htmlFor={option.id}
                      className="flex items-center justify-between rounded-lg border px-4 py-3 cursor-pointer has-data-[state=checked]:border-primary transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value={option.id} id={option.id} />
                        <div>
                          <p className="text-sm font-medium">{option.label}</p>
                          <p className="text-xs text-muted-foreground">
                            {option.duration}
                          </p>
                        </div>
                      </div>
                      {option.price === 0 ? (
                        <Badge variant="secondary">Free</Badge>
                      ) : (
                        <span className="text-sm font-medium">
                          ${option.price.toFixed(2)}
                        </span>
                      )}
                    </label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="cardName">Cardholder name</Label>
                  <Input id="cardName" placeholder="John Doe" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cardNumber">Card number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="expiry">Expiry date</Label>
                    <Input id="expiry" placeholder="MM / YY" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" placeholder="123" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ── Right Column — Order Summary ── */}
          <div>
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-base">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items */}
                <div className="space-y-4">
                  {products.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="relative bg-muted">
                        {item.product.images &&
                        item.product.images.length > 0 ? (
                          <div className="relative w-16 h-16 shrink-0 rounded overflow-hidden bg-gray-100">
                            <Image
                              src={item.product.images[0].url}
                              alt={item.product.title ?? "Product"}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-16 shrink-0 rounded bg-gray-100" />
                        )}
                        <span className="absolute -top-1 -right-1 size-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {item.product.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.variant.title}
                        </p>
                      </div>
                      <p className="text-sm font-medium shrink-0">
                        ${((item.unitPrice / 100.0) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Coupon */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Discount code"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <Button variant="outline" className="shrink-0">
                    Apply
                  </Button>
                </div>

                <Separator />

                {/* Totals */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>
                      {shippingCost === 0
                        ? "Free"
                        : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <Button className="w-full" size="lg">
                  Place Order
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By placing your order you agree to our Terms & Conditions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
