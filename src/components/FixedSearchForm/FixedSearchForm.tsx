import React, { FC } from "react";
import HeroSearchForm from "components/HeroSearchForm/HeroSearchForm";

interface FixedSearchFormProps {
  className?: string;
}

const FixedSearchForm: FC<FixedSearchFormProps> = ({ className = "" }) => {
  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-neutral-900 shadow-2xl p-4 lg:p-6 ${className}`}
      data-nc-id="FixedSearchForm"
    >
      <div className="w-full max-w-6xl mx-auto">
        <HeroSearchForm />
      </div>
    </div>
  );
};

export default FixedSearchForm;
