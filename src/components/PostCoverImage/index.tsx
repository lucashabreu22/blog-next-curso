import Link from "next/link";
import Image from "next/image";

type PostCoverImageProps = {
  imageProps: React.ComponentProps<typeof Image>;
  linkProps: React.ComponentProps<typeof Link>;
  children?: React.ReactNode;
};

export function PostCoverImage({ imageProps, linkProps }: PostCoverImageProps) {
  return (
    <Link {...linkProps} className=" overflow-hidden rounded-xl w-full h-full">
      <Image
        className="group-hover:scale-105 transition h-full w-full object-cover object-center"
        {...imageProps}
        alt={imageProps.alt}
      ></Image>
    </Link>
  );
}
