/* eslint-disable no-unused-vars */
export {};

declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: any) => void;
          }) => void;
          renderButton: (
            container: HTMLElement | null,
            options: {
              theme: string;
              size: string;
            }
          ) => void;
        };
      };
    };
  }
}
