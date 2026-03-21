import Link from "next/link";

type TopMenuItemProps = {
  title: string;
  pageRef: string;
};

export default function TopMenuItem({ title, pageRef }: TopMenuItemProps) {
  return (
    <Link href={pageRef}>
      <div className="text-white cursor-pointer hover:text-gray-300">
        {title}
      </div>
    </Link>
  );
}