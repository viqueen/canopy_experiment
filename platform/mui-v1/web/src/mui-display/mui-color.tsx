import { MuiV1DisplayColor } from "@canopy/api-web-sdk";

type MUiColor =
  | "inherit"
  | "action"
  | "disabled"
  | "primary"
  | "secondary"
  | "error"
  | "info"
  | "success"
  | "warning";

const muiColor = (color: MuiV1DisplayColor.Color): MUiColor => {
  switch (color) {
    case MuiV1DisplayColor.Color.PRIMARY:
      return "primary";
    case MuiV1DisplayColor.Color.SECONDARY:
      return "secondary";
    case MuiV1DisplayColor.Color.SUCCESS:
      return "success";
    case MuiV1DisplayColor.Color.UNSPECIFIED:
      return "inherit";
  }
};

export { muiColor };
