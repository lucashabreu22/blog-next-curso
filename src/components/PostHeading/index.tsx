import Link from "next/link";

type PostHeadingProps = {
  children?: React.ReactNode;
  url: string;
  as: "h1" | "h2";
};

const headingClassStyles = {
  h1: "text-2xl/tight font-extrabold sm:text-4xl/tight",
  h2: "text-xl/tight font-bold sm:text-2xl/tight",
};

export function PostHeading({ children, url, as: Tag }: PostHeadingProps) {
  return (
    <Tag className={headingClassStyles[Tag]}>
      <Link className="group-hover:text-slate-600 transition" href={url}>
        {children}
      </Link>
    </Tag>
  );
}
