// hooks/useRemoveExtensionAttributes.ts
"use client";

import { useEffect } from "react";

/**
 * Hook to remove attributes added by browser extensions
 *
 * This prevents React hydration warnings like:
 * "Warning: Extra attributes from the server: fdprocessedid"
 *
 * Common sources:
 * - Password managers (LastPass, 1Password, Dashlane)
 * - Form autofill extensions
 * - Tracking scripts (Google Tag Manager)
 *
 * @param selector - CSS selector to target specific elements (default: "form")
 */
export function useRemoveExtensionAttributes(selector: string = "form") {
  useEffect(() => {
    // List of attributes commonly added by browser extensions
    const extensionAttributes = [
      // Form Data / Password managers
      "fdprocessedid",
      "data-form-type",

      // LastPass
      "data-lastpass-icon-root",
      "data-lastpass-root",

      // 1Password
      "data-1p-ignore",
      "data-1p-id",

      // Dashlane
      "data-dashlane-label",
      "data-dashlane-rid",

      // Google Tag Manager
      "data-gtm-form-interact-field-id",
      "data-gtm-vis-recent-on-screen",

      // Other common ones
      "data-kwimpalastatus",
      "data-com-onepassword-filled",
    ];

    const removeExtensionAttributes = () => {
      const targetElements = document.querySelectorAll(selector);

      targetElements.forEach((target) => {
        // Remove from target itself
        extensionAttributes.forEach((attr) => {
          if (target.hasAttribute(attr)) {
            target.removeAttribute(attr);
          }
        });

        // Remove from all children
        const allElements = target.querySelectorAll("*");
        allElements.forEach((element) => {
          extensionAttributes.forEach((attr) => {
            if (element.hasAttribute(attr)) {
              element.removeAttribute(attr);
            }
          });
        });
      });
    };

    // Run immediately after mount
    removeExtensionAttributes();

    // Run again after a delay to catch late additions
    const timeoutId = setTimeout(removeExtensionAttributes, 100);

    // Use MutationObserver for continuous cleanup
    // This catches attributes added during hydration by browser extensions
    const observer = new MutationObserver(removeExtensionAttributes);
    const targetElements = document.querySelectorAll(selector);

    targetElements.forEach((target) => {
      observer.observe(target, {
        attributes: true,
        attributeFilter: extensionAttributes,
        subtree: true,
      });
    });

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [selector]);
}
