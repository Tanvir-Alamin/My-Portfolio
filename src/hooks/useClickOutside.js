import { useEffect } from 'react';

/**
 * Custom hook that triggers a callback when a click occurs outside of the specified element(s).
 * @param {React.MutableRefObject | React.MutableRefObject[]} refs - Ref or array of refs to the element(s) to ignore.
 * @param {Function} handler - Callback to trigger when a click occurs outside.
 */
export const useClickOutside = (refs, handler) => {
  useEffect(() => {
    const listener = (event) => {
      const refsArray = Array.isArray(refs) ? refs : [refs];
      
      // Do nothing if clicking on any of the target elements or their children
      if (
        refsArray.some(
          (ref) => !ref.current || ref.current.contains(event.target)
        )
      ) {
        return;
      }

      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [refs, handler]);
};
