"use client";

type NotFoundProps = {
  errorNumber?: string;
  content?: React.ReactNode;
  errorTitle?: string;
};

export default function ErrorMessage({
  errorNumber,
  content,
  errorTitle,
}: NotFoundProps) {
  return (
    <>
      <title>{errorTitle}</title>
      <div className="min-h-[320] bg-slate-900 text-slate-100 mb-16 p-8 rounded-xl flex items-center justify-center text-center">
        <div>
          <h1 className="text-7xl font-bold">{errorNumber}</h1>
          <div>{content}</div>
        </div>
      </div>
    </>
  );
}
