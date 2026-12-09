import LiquidMetalButton from "@/components/buttons/LiquidMetalButton";
import SpecularButton from "@/components/buttons/SpecularButton";

// Primary: ThreeUI "Liquid Metal Button", light levels turned down (see the values marked Rivonix in its file).
export const PrimaryButton = LiquidMetalButton;

// Secondary: react-bits "SpecularButton" as a glass pill; the rim catches a light that follows the pointer.
export function SecondaryButton({ children, ...rest }) {
  return <SpecularButton size="md" radius={999} blur={10} tintOpacity={0.07} className="sb" {...rest}>{children}</SpecularButton>;
}
