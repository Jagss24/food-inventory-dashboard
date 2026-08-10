import React from "react";
import UiModal from "./UiModal";
import UiButton from "../Button/UiButton";
import { cn } from "@/lib/clsx";

interface IConfirmationModalProps {
  isOpen: boolean;
  handleClose: () => void;
  onCancelAction?: () => void;
  className?: string;
  icon?: React.ReactNode;
  headSection?: string;
  subHeading?: string;
  onCancelText?: string;
  actionButtonIcon?: React.ReactNode;
  actionButtonClassName?: string;
  actionButtonText?: string;
  onActionButtonClick?: () => void;
  isLoading?: boolean;
}
const UiConfirmationModal = ({
  isOpen,
  handleClose,
  className,
  icon,
  headSection = "",
  subHeading = "",
  onCancelAction = handleClose,
  onCancelText = "Cancel",
  actionButtonIcon,
  actionButtonClassName,
  onActionButtonClick = () => {},
  isLoading = false,
  actionButtonText = "Confirm",
}: IConfirmationModalProps) => {
  return (
    <UiModal
      isOpen={isOpen}
      handleCloseModal={handleClose}
      headSection={<div></div>}
      containerClass={"w-96"}
    >
      <div
        className={cn("flex flex-col gap-2  items-center w-full", className)}
      >
        <div className="flex item-center w-full justify-center">{icon}</div>
        <h2 className="text-base font-semibold text-heading">{headSection}</h2>
        <h5 className="text-sm text-subHeading text-center">{subHeading}</h5>
        <section className="flex items-center gap-2 mt-4 w-full">
          <UiButton
            variant="secondary"
            className="w-full bg-surface text-text-secondary"
            onClick={onCancelAction}
          >
            {onCancelText}
          </UiButton>
          <UiButton
            variant="primary"
            leftIcon={actionButtonIcon}
            className={cn("w-full", actionButtonClassName)}
            onClick={onActionButtonClick}
            isLoading={isLoading}
          >
            {actionButtonText}
          </UiButton>
        </section>
      </div>
    </UiModal>
  );
};

export default UiConfirmationModal;
