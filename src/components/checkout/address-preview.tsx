interface AddressPreviewProps {
  id: string;
  recipientName: string;
  province: string;
  city: string;
  subdistrict: string;
  village: string;
  postalCode: string;
  address: string;
  isPrimary: boolean;
}

export default function AddressPreview({
  id,
  recipientName,
  isPrimary,
  province,
  city,
  subdistrict,
  village,
  postalCode,
  address,
}: AddressPreviewProps) {
  return (
    <div key={id} className="ml-c-7 pt-c-2 text-left">
      <div className="flex items-center gap-c-2">
        <span className="text-c-4-5 font-semibold">{recipientName}</span>
        {isPrimary && (
          <span className="text-c-3 font-semibold text-green-700 bg-green-100 px-c-2 py-c-0-5 rounded-c-2">
            Primary
          </span>
        )}
      </div>
      <div className="pt-c-2 text-c-4 text-muted-foreground">
        {[address, village, subdistrict, city, province, postalCode].filter(Boolean).join(", ")}
      </div>
    </div>
  );
}
