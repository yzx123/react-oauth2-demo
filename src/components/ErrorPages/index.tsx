import { ErrorPage } from "./ErrorPage";

export const Page404 = () => {
  return (
    <>
      <ErrorPage code="404" />
    </>
  );
};

export const Page503 = () => {
  return <ErrorPage code="503" />;
};
