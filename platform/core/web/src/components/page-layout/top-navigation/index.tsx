import React from "react";
import { CoreUxpV1Model } from "@canopy/api-web-sdk";

interface TopNavigationProps {
  data?: CoreUxpV1Model.WebTopNavigation;
}

const TopNavigation = ({ data }: TopNavigationProps) => {
  return <div>{JSON.stringify(data)}</div>;
};

export { TopNavigation };
