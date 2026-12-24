export const changeInputVisibility = (
  e: React.MouseEvent<HTMLDivElement, MouseEvent>,
) => {
  const input = (e.currentTarget as HTMLElement).parentElement
    ?.firstElementChild as HTMLInputElement;
  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
};
