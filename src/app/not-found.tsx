import ErrorMessage from "@/components/ErrorMessage/errorMessageIndex";

export default function NotFound() {
  return (
    <ErrorMessage
      errorNumber="404"
      errorTitle="404 - Not Found"
      content="Page Not Found"
    />
  );
}
