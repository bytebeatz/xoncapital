import { ComponentProps } from "react";

export function Button(props: ComponentProps<"button">) {
  return (
    <button
      {...props}
      className={[
        "rounded-xl px-4 py-2",
        "bg-white text-black hover:bg-zinc-200",
        props.className,
      ].join(" ")}
    />
  );
}
