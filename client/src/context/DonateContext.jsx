import { createContext, useContext, useState } from 'react';

/* Tracks which campaign the Donate modal should credit. When the modal is
   opened from a campaign page we set that campaign; from generic buttons the
   donation goes to the featured campaign chosen by the modal itself. */
const DonateContext = createContext(null);

export function DonateProvider({ children }) {
  const [campaign, setCampaign] = useState(null);
  return (
    <DonateContext.Provider value={{ campaign, setCampaign }}>{children}</DonateContext.Provider>
  );
}

export const useDonate = () => useContext(DonateContext);
