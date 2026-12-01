import type React from "react";

interface ResponsivePageContainerProps {
  children: React.ReactNode;
}

/**
 * Same component as the ishan project's ResponsivePageContainer, on Tailwind's default
 * breakpoints (ishan's custom-sm / custom-md / custom-lg classes actually switch at
 * 640 / 768 / 1024px, which are sm / md / lg):
 *   side padding 16px -> 40px (sm) -> 64px (md) -> 90px (1440px)
 *   content width capped at 1440px
 * Keep `--spacing-gutter` in globals.css in sync with the padding steps.
 */
export const ResponsivePageContainer = ({
  children,
}: ResponsivePageContainerProps) => {
  return (
    <div className="flex justify-center h-full w-full">
      <div className="px-4 w-full h-full sm:px-10 md:px-16 lg:w-[1440px] min-[1440px]:px-[90px]">
        {children}
      </div>
    </div>
  );
};
