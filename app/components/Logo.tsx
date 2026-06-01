import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return <Image src="/logo.svg" alt="SAND Studio" width={160} height={48} className={className} priority />;
}
