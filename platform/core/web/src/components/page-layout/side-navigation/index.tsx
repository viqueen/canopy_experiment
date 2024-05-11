import React from "react";

import { CoreUxpV1Model } from "@canopy/api-web-sdk";

interface SideNavigationProps {
  data?: CoreUxpV1Model.WebSideNavigation;
}

const SideNavigation = ({ data }: SideNavigationProps) => {
  return <div>Side {JSON.stringify(data)}</div>;
};

export { SideNavigation };
