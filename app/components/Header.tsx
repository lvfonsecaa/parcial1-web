import Image from "next/image"

export default async function Header({
}: {
}) {
  return (
    <Image className="size-24 object-center src = '/image/harrypotter'"/>
);
}