"use client";
import { useModal } from "../hooks/useModal";
import BudgetModal from "../common/modals/BudgetModal";
import { ModalRoot } from "../components/ui/Modal";

interface ModalLayoutProps {
  children: React.ReactNode;
}
const ModalLayout = ({ children }: ModalLayoutProps) => {
  const { state } = useModal();
  const modalType = state.modalType;
  console.log("Modal Layout Modal Type:", modalType);
  return (
    <>
      <ModalRoot>
        <>{modalType === "BudgetModal" && <BudgetModal />}</>
      </ModalRoot>
      {children}
    </>
  );
};

export default ModalLayout;
