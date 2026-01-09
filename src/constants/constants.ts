import { ButtonPropsWithFaIcon } from "@/type";
import { faPen, faTrashAlt } from "@fortawesome/free-solid-svg-icons";

export const BASE_PATH = "/api";

export const actionsConfig = {
  cancel: {
    children: "Cancel",
    type: "default",
  } satisfies ButtonPropsWithFaIcon,
  save: {
    children: "Save",
    type: "primary",
  } satisfies ButtonPropsWithFaIcon,
  create: {
    children: "Create",
    type: "primary",
  } satisfies ButtonPropsWithFaIcon,
  edit: {
    children: "Edit",
    faIcon: faPen,
    type: "text",
  } satisfies ButtonPropsWithFaIcon,
  delete: {
    children: "Delete",
    type: "text",
    faIcon: faTrashAlt,
  } satisfies ButtonPropsWithFaIcon,
  back: {
    children: "Back",
    type: "primary",
  } satisfies ButtonPropsWithFaIcon,
};
