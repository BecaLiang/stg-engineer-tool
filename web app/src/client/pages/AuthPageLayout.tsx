import { ReactNode } from "react";
import LanguageSwitcher from "../pages/layout/LanguageSwitcher";

export function AuthPageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
          <div className="-mt-8">{children}</div>
          <div className="mt-4">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </div>
  );
}
