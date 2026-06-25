import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
toastOptions={{
  classNames: {
    toast: "group toast !bg-ink-900 !border-ink-700 !text-bone !shadow-lg",
    title: "!text-bone",
    description: "!text-bone-200",
    actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
    cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
  },
}}
      {...props}
    />
  );
};

export { Toaster, toast };
