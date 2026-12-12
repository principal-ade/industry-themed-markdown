import { ThemeProvider, overrideColors } from '@principal-ade/industry-theme';
import type { Theme } from '@principal-ade/industry-theme';
import React, { createContext, useContext, useState } from 'react';

/**
 * Named color variants of one theme, for stories that switch between them.
 * industry-theme 2.0 has no color modes: a variant is a complete theme, and
 * switching means handing a different theme to `ThemeProvider`.
 */
export interface VariantSet {
  base: Theme;
  variants: Record<string, Theme>;
}

export const variantSet = (base: Theme): VariantSet => ({ base, variants: {} });

/** Add a variant: `colors` over the base theme, or over the variant named `from`. */
export const addVariant = (
  set: VariantSet,
  name: string,
  colors: Partial<Theme['colors']>,
  from?: string,
): VariantSet => ({
  base: set.base,
  variants: {
    ...set.variants,
    [name]: overrideColors((from && set.variants[from]) || set.base, colors),
  },
});

const VariantContext = createContext<{ mode: string; setMode: (mode: string) => void }>({
  mode: '',
  setMode: () => {},
});

/** Holds the selected variant name ('' is the base theme) and provides its theme. */
export const VariantProvider: React.FC<{ set: VariantSet; children: React.ReactNode }> = ({
  set,
  children,
}) => {
  const [mode, setMode] = useState('');
  return (
    <VariantContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={set.variants[mode] ?? set.base}>{children}</ThemeProvider>
    </VariantContext.Provider>
  );
};

export const useVariant = () => useContext(VariantContext);
